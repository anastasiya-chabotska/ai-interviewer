import React, { useState, useEffect, useRef } from 'react';
import { Problem, Persona, InterviewMode, TranscriptEntry, FeedbackReport } from '../types';
import { AudioController } from '../services/audio';
import { ScreenShareController } from '../services/screenShare';
import { CodeEditor } from './CodeEditor';
import { WhiteboardCanvas } from './WhiteboardCanvas';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  LogOut, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Monitor, 
  Flame, 
  HeartHandshake, 
  Briefcase,
  Play,
  Pause,
  AlertTriangle,
  RotateCcw,
  ListOrdered
} from 'lucide-react';

interface InterviewScreenProps {
  mode: InterviewMode;
  problem: Problem;
  persona: Persona;
  userLanguage: string;
  useExternalScreenShare: boolean;
  onEndInterview: (report: FeedbackReport, transcript: TranscriptEntry[]) => void;
  onExitWithoutReport: () => void;
}

export const InterviewScreen: React.FC<InterviewScreenProps> = ({
  mode,
  problem,
  persona,
  userLanguage,
  useExternalScreenShare,
  onEndInterview,
  onExitWithoutReport
}) => {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isMicMuted, setIsMicMuted] = useState<boolean>(false);
  const [isAiMuted, setIsAiMuted] = useState<boolean>(false);
  const [aiStatus, setAiStatus] = useState<'listening' | 'speaking' | 'analyzing' | 'idle'>('listening');
  
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [showTranscript, setShowTranscript] = useState<boolean>(true);
  const [showProblemPanel, setShowProblemPanel] = useState<boolean>(true);

  const [sessionSeconds, setSessionSeconds] = useState<number>(0);
  const [codeSnapshot, setCodeSnapshot] = useState<string>('');
  const [diagramSnapshot, setDiagramSnapshot] = useState<string>('');
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);

  const audioControllerRef = useRef<AudioController | null>(null);
  const screenShareControllerRef = useRef<ScreenShareController | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const isMicMutedRef = useRef<boolean>(false);
  const isAiMutedRef = useRef<boolean>(false);

  // Sync mic mute state
  useEffect(() => {
    isMicMutedRef.current = isMicMuted;
    if (audioControllerRef.current) {
      audioControllerRef.current.setMicMuted(isMicMuted);
    }
  }, [isMicMuted]);

  // Sync AI mute state
  useEffect(() => {
    isAiMutedRef.current = isAiMuted;
    if (isAiMuted && audioControllerRef.current) {
      audioControllerRef.current.interrupt();
      setAiStatus('listening');
    }
  }, [isAiMuted]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcript]);

  // Connect to Gemini Live WebSocket Server
  useEffect(() => {
    const audioCtrl = new AudioController();
    audioControllerRef.current = audioCtrl;

    audioCtrl.setOnPlaybackStateChange((isPlaying) => {
      setAiStatus(isPlaying ? 'speaking' : 'listening');
    });

    const screenCtrl = new ScreenShareController();
    screenShareControllerRef.current = screenCtrl;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/api/live-session`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log('WebSocket connected to live-session server');
      setIsConnected(true);

      // Send Initialization Config
      socket.send(
        JSON.stringify({
          type: 'init',
          problem,
          persona,
          mode,
          userLanguage
        })
      );

      // Start Microphone stream
      audioCtrl.startMicrophone((pcmBase64) => {
        if (!isMicMutedRef.current && socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify({ type: 'audio', data: pcmBase64 }));
        }
      });

      // External screen share if enabled
      if (useExternalScreenShare) {
        screenCtrl.startScreenShare((jpegBase64) => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ type: 'image', data: jpegBase64 }));
          }
        });
      }
    };

    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);

        if (msg.type === 'ready') {
          console.log('Gemini Live API is ready');
          setAiStatus('listening');
          // Add intro system message
          addTranscriptEntry('system', `AI Interviewer ${persona.name} connected. Interview started.`);
        } else if (msg.type === 'audio') {
          if (!isAiMutedRef.current) {
            setAiStatus('speaking');
            audioCtrl.playAudioChunk(msg.data);
          }
        } else if (msg.type === 'transcript') {
          if (msg.text) {
            addTranscriptEntry(msg.speaker, msg.text);
          }
        } else if (msg.type === 'interrupted') {
          audioCtrl.interrupt();
          setAiStatus('listening');
        } else if (msg.type === 'error') {
          console.warn('Socket message error:', msg.message);
        }
      } catch (err) {
        console.error('Socket parse error:', err);
      }
    };

    socket.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    };

    setWs(socket);

    return () => {
      socket.close();
      audioCtrl.cleanup();
      screenCtrl.stopScreenShare();
    };
  }, []);

  const addTranscriptEntry = (speaker: 'ai' | 'user' | 'system', text: string) => {
    setTranscript((prev) => {
      // Append or aggregate text if speaker matches last entry within 2 seconds
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && speaker !== 'system') {
        return [
          ...prev.slice(0, -1),
          { ...last, text: `${last.text} ${text}` }
        ];
      }
      return [
        ...prev,
        {
          id: Date.now().toString(),
          speaker,
          text,
          timestamp: formatTime(sessionSeconds),
          seconds: sessionSeconds
        }
      ];
    });
  };

  const handleAskHint = () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'text', text: "Can you give me a small hint for this problem?" }));
      addTranscriptEntry('user', "[Asked for a hint]");
    }
  };

  const handleEscalateTwist = () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'escalate' }));
      addTranscriptEntry('system', "Triggered complexity review & escalation twist.");
    }
  };

  const handleFinishAndGenerateReport = async () => {
    try {
      setIsGeneratingReport(true);

      const response = await fetch('/api/generate-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem,
          persona,
          transcript,
          codeSnapshot,
          diagramSnapshot
        })
      });

      const data = await response.json();
      setIsGeneratingReport(false);

      if (data.report) {
        onEndInterview(data.report, transcript);
      } else {
        alert('Failed to generate report: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error generating report:', err);
      setIsGeneratingReport(false);
      alert('Error generating report.');
    }
  };

  // Persona avatar icon
  const PersonaAvatarIcon = 
    persona.id === 'friendly' ? HeartHandshake :
    persona.id === 'neutral' ? Briefcase : Flame;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col h-screen overflow-hidden">
      {/* Top Header Navigation Bar */}
      <header className="h-14 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">
              Interviewer
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-medium border border-indigo-500/30">
              {mode === 'coding' ? 'Coding Mode' : 'System Design'}
            </span>
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          {/* Persona Badge */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800">
            <PersonaAvatarIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold">{persona.name}</span>
          </div>

          {/* Connection Status */}
          <div className="flex items-center gap-1.5 text-xs">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
              {isConnected ? 'Gemini Live Connected' : 'Connecting...'}
            </span>
          </div>
        </div>

        {/* Center Timer */}
        <div className="hidden md:flex items-center gap-2 font-mono text-sm px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">
          <span className="text-slate-500 text-xs">ELAPSED</span>
          <span className="font-bold text-slate-200">{formatTime(sessionSeconds)}</span>
        </div>

        {/* Right Header Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowProblemPanel(!showProblemPanel)}
            className={`px-2.5 py-1 rounded text-xs flex items-center gap-1 border transition-colors ${
              showProblemPanel ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Problem</span>
          </button>

          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className={`px-2.5 py-1 rounded text-xs flex items-center gap-1 border transition-colors ${
              showTranscript ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Transcript</span>
          </button>

          <button
            onClick={handleFinishAndGenerateReport}
            disabled={isGeneratingReport}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isGeneratingReport ? 'Analyzing...' : 'End & Generate Report'}</span>
          </button>
        </div>
      </header>

      {/* Main Split-Screen Workspace */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Left Side: Problem Statement Panel (Collapsible) */}
        {showProblemPanel && (
          <div className="w-80 md:w-96 bg-slate-950 border-r border-slate-800 flex flex-col min-h-0 overflow-y-auto p-4 space-y-4 shrink-0">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-0.5 rounded font-semibold border ${
                  problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}>
                  {problem.difficulty}
                </span>
                <span className="text-xs text-slate-400 font-mono">{problem.category}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-100">{problem.title}</h2>
            </div>

            {/* Description */}
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
              {problem.description}
            </div>

            {/* Constraints */}
            {problem.constraints && problem.constraints.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Constraints</h3>
                <ul className="space-y-1 text-xs text-slate-300 font-mono">
                  {problem.constraints.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-indigo-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Scale Metrics if System Design */}
            {problem.scaleMetrics && (
              <div className="p-3 bg-indigo-950/20 border border-indigo-500/30 rounded-lg space-y-1 text-xs">
                <h3 className="font-bold text-indigo-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Scale Target Metrics
                </h3>
                {problem.scaleMetrics.qps && <div><span className="text-slate-400">QPS:</span> <span className="font-mono text-slate-200">{problem.scaleMetrics.qps}</span></div>}
                {problem.scaleMetrics.storage && <div><span className="text-slate-400">Storage:</span> <span className="font-mono text-slate-200">{problem.scaleMetrics.storage}</span></div>}
                {problem.scaleMetrics.latency && <div><span className="text-slate-400">Latency:</span> <span className="font-mono text-slate-200">{problem.scaleMetrics.latency}</span></div>}
              </div>
            )}
          </div>
        )}

        {/* Center Workspace: Code Editor or Whiteboard Canvas */}
        <div className="flex-1 flex flex-col min-w-0 p-3 bg-slate-950 space-y-3">
          <div className="flex-1 min-h-0">
            {mode === 'coding' ? (
              <CodeEditor
                problem={problem}
                initialLanguage={userLanguage}
                onCodeChange={(code) => setCodeSnapshot(code)}
                onRunSuccess={handleEscalateTwist}
              />
            ) : (
              <WhiteboardCanvas
                onCanvasSnapshot={(jpegBase64) => {
                  setDiagramSnapshot(jpegBase64);
                  if (ws && ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ type: 'image', data: jpegBase64 }));
                  }
                }}
              />
            )}
          </div>

          {/* AI Voice Status & Controls Toolbar */}
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-3 shadow-lg">
            {/* AI Avatar & Live Wave Visualizer */}
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${persona.avatarBg} flex items-center justify-center text-white font-bold shadow-md`}>
                <PersonaAvatarIcon className="w-5 h-5" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-200">{persona.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase flex items-center gap-1 ${
                    aiStatus === 'speaking' && !isAiMuted ? 'bg-emerald-500/20 text-emerald-400 animate-pulse border border-emerald-500/30' :
                    isMicMuted ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                    isAiMuted ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                    'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  }`}>
                    {aiStatus === 'speaking' && !isAiMuted ? 'AI Speaking' :
                     isMicMuted ? 'Mic Muted' :
                     isAiMuted ? 'Mute AI' :
                     'Listening...'}
                  </span>
                </div>

                {/* Animated Audio Waveform */}
                <div className="flex items-center gap-1 mt-1">
                  {[40, 70, 30, 90, 50, 80, 40].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-150 ${
                        aiStatus === 'speaking' && !isAiMuted ? 'bg-indigo-400 animate-bounce' : isMicMuted ? 'bg-slate-800' : 'bg-slate-700'
                      }`}
                      style={{
                        height: aiStatus === 'speaking' && !isAiMuted ? `${Math.max(6, Math.min(20, h))}px` : '6px',
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Audio & Interview Quick Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMicMuted(!isMicMuted)}
                className={`p-2.5 rounded-lg border font-medium text-xs flex items-center gap-1.5 transition-colors ${
                  isMicMuted
                    ? 'bg-rose-950/60 text-rose-300 border-rose-800/80'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
                title={isMicMuted ? 'Unmute Microphone' : 'Mute Microphone'}
              >
                {isMicMuted ? <MicOff className="w-4 h-4 text-rose-400" /> : <Mic className="w-4 h-4 text-emerald-400" />}
                <span className="hidden sm:inline">{isMicMuted ? 'Mic Muted' : 'Mute Mic'}</span>
              </button>

              <button
                onClick={() => setIsAiMuted(!isAiMuted)}
                className={`p-2.5 rounded-lg border font-medium text-xs flex items-center gap-1.5 transition-colors ${
                  isAiMuted
                    ? 'bg-amber-950/60 text-amber-300 border-amber-800/80'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
                title={isAiMuted ? 'Unmute AI' : 'Mute AI'}
              >
                {isAiMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
                <span className="hidden sm:inline">{isAiMuted ? 'Mute AI' : 'Mute AI'}</span>
              </button>

              <div className="h-6 w-[1px] bg-slate-800 mx-1" />

              <button
                onClick={handleAskHint}
                className="px-3 py-2 rounded-lg bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/40 text-indigo-300 font-semibold text-xs flex items-center gap-1.5 transition-all"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Ask Hint</span>
              </button>

              <button
                onClick={handleEscalateTwist}
                className="px-3 py-2 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/40 text-amber-300 font-semibold text-xs flex items-center gap-1.5 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden md:inline">Trigger Follow-Up Twist</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Live Transcript Drawer */}
        {showTranscript && (
          <div className="w-80 md:w-96 bg-slate-950 border-l border-slate-800 flex flex-col min-h-0 shrink-0">
            <div className="p-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-200">
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Live Interview Transcript</span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">{transcript.length} messages</span>
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-3 font-sans text-xs leading-relaxed">
              {transcript.length === 0 ? (
                <div className="text-center py-8 text-slate-500 italic">
                  Session started. Speak out loud to begin the interview!
                </div>
              ) : (
                transcript.map((entry) => (
                  <div
                    key={entry.id}
                    className={`p-3 rounded-xl border ${
                      entry.speaker === 'ai'
                        ? 'bg-indigo-950/30 border-indigo-500/30 text-indigo-200'
                        : entry.speaker === 'user'
                        ? 'bg-slate-900 border-slate-800 text-slate-200'
                        : 'bg-slate-950 border-slate-800/80 text-slate-400 font-mono text-[11px]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 text-[10px] font-mono text-slate-400">
                      <span className="font-bold uppercase tracking-wider">
                        {entry.speaker === 'ai' ? persona.name : entry.speaker === 'user' ? 'Candidate' : 'System'}
                      </span>
                      <span>{entry.timestamp}</span>
                    </div>
                    <div>{entry.text}</div>
                  </div>
                ))
              )}
              <div ref={transcriptEndRef} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
