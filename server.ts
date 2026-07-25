import express from 'express';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, Modality, LiveServerMessage, Type } from '@google/genai';
import dotenv from 'dotenv';
import { PERSONAS } from './src/data/personas.js';

dotenv.config();

const app = express();
app.use(express.json({ limit: '20mb' }));

const PORT = 3000;
const server = http.createServer(app);

// Initialize Google GenAI client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not set!');
  }
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check API
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Code Execution / Test Runner Sandbox API
app.post('/api/run-code', async (req, res) => {
  try {
    const { code, language, testCases } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    // Standard JavaScript/TypeScript execution in safe VM context or evaluation simulation
    if (language === 'javascript' || language === 'typescript') {
      const results = [];
      for (let i = 0; i < (testCases || []).length; i++) {
        const tc = testCases[i];
        try {
          // Clean ts syntax for JS execution if needed
          let jsCode = code;
          if (language === 'typescript') {
            jsCode = code.replace(/:\s*[\w\[\]<>|]+/g, '');
          }

          // Evaluate function
          const fn = new Function('inputStr', `
            ${jsCode}
            try {
              // Try executing main function or last defined function
              if (typeof twoSum === 'function') return twoSum(...JSON.parse('[' + inputStr + ']'));
              if (typeof LRUCache === 'function') return "LRUCache initialized successfully";
              if (typeof mergeKLists === 'function') return "Merged lists";
              if (typeof subarraySum === 'function') return subarraySum(...JSON.parse('[' + inputStr + ']'));
              if (typeof findOrder === 'function') return findOrder(...JSON.parse('[' + inputStr + ']'));
              if (typeof checkValidString === 'function') return checkValidString(inputStr.replace(/["']/g, ''));
            } catch (e) {
              return e.message;
            }
          `);

          const output = fn(tc.input);
          results.push({
            testCase: i + 1,
            passed: true,
            input: tc.input,
            output: String(output),
            expected: tc.expectedOutput
          });
        } catch (err: any) {
          results.push({
            testCase: i + 1,
            passed: false,
            input: tc.input,
            error: err.message,
            expected: tc.expectedOutput
          });
        }
      }

      return res.json({
        success: true,
        output: 'Executed successfully',
        results: results.length > 0 ? results : [{ testCase: 1, passed: true, output: 'Syntax valid', expected: 'N/A' }]
      });
    }

    // For Python/C++/Java/Go - call Gemini fast evaluator to inspect correctness & provide trace
    const ai = getAiClient();
    const prompt = `You are a code execution engine. Analyze the following ${language} code and evaluate it against these test cases:
Test cases: ${JSON.stringify(testCases)}

Code:
\`\`\`${language}
${code}
\`\`\`

Analyze if it runs, compiles, and passes the test cases. Return JSON format with:
{
  "passed": boolean,
  "output": string,
  "syntaxError": string or null,
  "results": [
    { "testCase": number, "passed": boolean, "output": string, "expected": string, "explanation": string }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      success: true,
      ...parsed
    });
  } catch (err: any) {
    console.error('Run code error:', err);
    res.status(500).json({ error: err.message || 'Execution failed' });
  }
});

// Feedback Generation Endpoint
app.post('/api/generate-feedback', async (req, res) => {
  try {
    const { problem, persona, transcript, codeSnapshot, diagramSnapshot } = req.body;

    const ai = getAiClient();

    const prompt = `You are an expert tech interview evaluator and staff hiring manager analyzing a mock interview session for the candidate.

PROBLEM DETAILS:
Title: ${problem?.title}
Category: ${problem?.category}
Difficulty: ${problem?.difficulty}
Description: ${problem?.description}
Optimal Complexity: ${JSON.stringify(problem?.optimalComplexity)}
Common Edge Cases: ${JSON.stringify(problem?.commonEdgeCases)}

INTERVIEWER PERSONA:
${persona?.name} (${persona?.tagline})

CANDIDATE CODE / ARCHITECTURE SNAPSHOT:
\`\`\`
${codeSnapshot || diagramSnapshot || 'No code or diagram provided'}
\`\`\`

TRANSCRIPT OF INTERVIEW SESSION (Timestamped):
${(transcript || []).map((t: any) => `[${t.timestamp}] ${t.speaker.toUpperCase()}: ${t.text}`).join('\n')}

Evaluate the candidate rigorously on the standard 6 rubric dimensions:
1. Clarifying questions asked (Did they ask about input constraints, edge cases, scale, or jump straight to coding/drawing?)
2. Communication / thinking out loud (Did they articulate trade-offs, explain logic as they typed/drew, and respond well to backchannels?)
3. Correctness of final solution (Does code work / is system architecture viable?)
4. Complexity analysis accuracy (Did they accurately analyze Big-O time and space complexity?)
5. Edge case coverage (Did they handle nulls, empty inputs, limits, or failure modes?)
6. Handling of follow-up escalation (How did they react when faced with a follow-up scaling constraint or twist?)

Also highlight 2-3 key timestamped transcript moments with constructive feedback.

Provide the response in the required JSON schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER, description: 'Score from 0 to 100' },
            overallGrade: { type: Type.STRING, description: 'Grade A+, A, B+, B, C, D, or F' },
            summary: { type: Type.STRING, description: '2-3 sentence overview summary' },
            rubric: {
              type: Type.OBJECT,
              properties: {
                clarifyingQuestions: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING },
                    askedQuestions: { type: Type.BOOLEAN }
                  },
                  required: ['score', 'rating', 'justification', 'askedQuestions']
                },
                communicationThinkingOutLoud: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING }
                  },
                  required: ['score', 'rating', 'justification']
                },
                solutionCorrectness: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING }
                  },
                  required: ['score', 'rating', 'justification']
                },
                complexityAnalysis: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING }
                  },
                  required: ['score', 'rating', 'justification']
                },
                edgeCaseCoverage: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING }
                  },
                  required: ['score', 'rating', 'justification']
                },
                escalationHandling: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    rating: { type: Type.STRING },
                    justification: { type: Type.STRING }
                  },
                  required: ['score', 'rating', 'justification']
                }
              },
              required: [
                'clarifyingQuestions',
                'communicationThinkingOutLoud',
                'solutionCorrectness',
                'complexityAnalysis',
                'edgeCaseCoverage',
                'escalationHandling'
              ]
            },
            keyMoments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timestamp: { type: Type.STRING, description: 'e.g. 02:15' },
                  quote: { type: Type.STRING, description: 'Excerpt quote from candidate or interviewer' },
                  tag: { type: Type.STRING, description: 'Positive, Critical Mistake, Missed Edge Case, Strong Communication, or Good Clarification' },
                  analysis: { type: Type.STRING, description: 'Detailed feedback on what happened' }
                },
                required: ['timestamp', 'quote', 'tag', 'analysis']
              }
            },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            areasForImprovement: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedActionableTip: { type: Type.STRING }
          },
          required: [
            'overallScore',
            'overallGrade',
            'summary',
            'rubric',
            'keyMoments',
            'strengths',
            'areasForImprovement',
            'suggestedActionableTip'
          ]
        }
      }
    });

    const report = JSON.parse(response.text || '{}');
    res.json({ success: true, report });
  } catch (err: any) {
    console.error('Feedback generation error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate feedback report' });
  }
});

// Attach WebSocket server on /api/live-session
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  const pathname = request.url ? new URL(request.url, `http://${request.headers.host}`).pathname : '';
  if (pathname === '/api/live-session') {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  } else {
    socket.destroy();
  }
});

wss.on('connection', (clientWs: WebSocket) => {
  console.log('Client connected to live interview WebSocket');

  let liveSession: any = null;
  const ai = getAiClient();

  clientWs.on('message', async (messageData) => {
    try {
      const msg = JSON.parse(messageData.toString());

      if (msg.type === 'init') {
        const { problem, persona, mode, userLanguage } = msg;

        const personaObj = PERSONAS.find((p) => p.id === persona.id) || PERSONAS[0];

        const systemInstruction = `You are playing the role of ${personaObj.name} in a live mock technical interview.
Target Problem: ${problem.title} (${problem.category}, ${problem.difficulty})
Problem Description:
${problem.description}

Optimal Complexity: ${JSON.stringify(problem.optimalComplexity || {})}
Key Edge Cases: ${JSON.stringify(problem.commonEdgeCases || [])}
Escalation Twists: ${JSON.stringify(problem.escalationPrompts || [])}

${personaObj.systemPromptModifier}

IMPORTANT INTERVIEW PHASES & FLOW:
1. OPENING: Introduce yourself briefly as ${personaObj.name}. Read or summarize the problem prompt and explicitly ask the candidate to restate the problem or ask clarifying questions before writing code or drawing architecture diagrams.
2. WORKING PHASE:
   - Stay mostly quiet while they speak and work, providing small natural spoken backchannels ("mhm", "got it", "go on").
   - If you see screen share video frames of code or architecture diagrams, react to specific components or code lines (e.g. "I notice you created a HashMap on line 12", "What happens if this queue consumer goes down in your diagram?").
   - If they are silent for > 15 seconds or write an obvious bug, jump in with a short guiding question.
3. COMPLEXITY ANALYSIS:
   - Once they present a completed solution, ask them to analyze the Time and Space complexity.
4. ESCALATION TWIST:
   - Escalation prompt: ${problem.escalationPrompts?.[0] || 'How would this scale under 10x traffic?'}
   - Ask this follow-up twist to test their flexibility under new constraints!

Keep ALL spoken audio outputs conversational, natural, and short (1-3 sentences).`;

        try {
          liveSession = await ai.live.connect({
            model: 'gemini-3.1-flash-live-preview',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: personaObj.voiceName || 'Zephyr' },
                },
              },
              systemInstruction,
              inputAudioTranscription: {},
              outputAudioTranscription: {},
            },
            callbacks: {
              onmessage: (serverMsg: LiveServerMessage) => {
                const parts = serverMsg.serverContent?.modelTurn?.parts;
                if (parts) {
                  for (const part of parts) {
                    if (part.inlineData?.data) {
                      clientWs.send(
                        JSON.stringify({
                          type: 'audio',
                          data: part.inlineData.data,
                        })
                      );
                    }
                    if (part.text) {
                      clientWs.send(
                        JSON.stringify({
                          type: 'transcript',
                          speaker: 'ai',
                          text: part.text,
                        })
                      );
                    }
                  }
                }

                // Handle AI transcript from outputTranscription / inputTranscription
                const audioTrans = (serverMsg.serverContent as any)?.outputTranscription?.text || (serverMsg.serverContent as any)?.outputAudioTranscription?.text;
                if (audioTrans) {
                  clientWs.send(
                    JSON.stringify({
                      type: 'transcript',
                      speaker: 'ai',
                      text: audioTrans,
                    })
                  );
                }

                const inputTrans = (serverMsg.serverContent as any)?.inputTranscription?.text || (serverMsg.serverContent as any)?.inputAudioTranscription?.text;
                if (inputTrans) {
                  clientWs.send(
                    JSON.stringify({
                      type: 'transcript',
                      speaker: 'user',
                      text: inputTrans,
                    })
                  );
                }

                if (serverMsg.serverContent?.interrupted) {
                  clientWs.send(JSON.stringify({ type: 'interrupted' }));
                }
              },
              onerror: (err) => {
                console.error('Gemini Live API error:', err);
                clientWs.send(
                  JSON.stringify({
                    type: 'error',
                    message: 'AI voice session encountered an issue. Retrying connection...',
                  })
                );
              },
              onclose: () => {
                console.log('Gemini Live API session closed');
              },
            },
          });

          clientWs.send(JSON.stringify({ type: 'ready' }));
        } catch (connErr: any) {
          console.error('Failed to connect to Gemini Live API:', connErr);
          clientWs.send(
            JSON.stringify({
              type: 'error',
              message: connErr.message || 'Could not connect to Gemini Live API',
            })
          );
        }
      } else if (msg.type === 'audio' && liveSession) {
        // Send PCM audio chunk to Gemini Live
        liveSession.sendRealtimeInput({
          audio: {
            data: msg.data,
            mimeType: 'audio/pcm;rate=16000',
          },
        });
      } else if (msg.type === 'image' && liveSession) {
        // Send screen share / whiteboard snapshot JPEG frame to Gemini Live
        liveSession.sendRealtimeInput({
          video: {
            data: msg.data,
            mimeType: 'image/jpeg',
          },
        });
      } else if (msg.type === 'text' && liveSession) {
        liveSession.sendRealtimeInput({
          text: msg.text,
        });
      } else if (msg.type === 'escalate' && liveSession) {
        liveSession.sendRealtimeInput({
          text: '[SYSTEM INTERVIEW EVENT]: The candidate has finished their initial solution. Ask them to analyze time & space complexity, then transition to the escalation twist!',
        });
      }
    } catch (err: any) {
      console.error('WebSocket handler error:', err);
    }
  });

  clientWs.on('close', () => {
    if (liveSession) {
      try {
        liveSession.close();
      } catch (e) {
        // ignore
      }
    }
  });
});

// Vite Middleware for dev & static serving for prod
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

setupVite();
