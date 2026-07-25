export type InterviewMode = 'coding' | 'system_design';

export type PersonaId = 'friendly' | 'neutral' | 'terse';

export interface Persona {
  id: PersonaId;
  name: string;
  tagline: string;
  voiceName: string;
  avatarBg: string;
  avatarIcon: string;
  description: string;
  traits: string[];
  systemPromptModifier: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  mode: InterviewMode;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  constraints: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  starterCode?: Record<string, string>; // language -> code
  testCases?: TestCase[];
  scaleMetrics?: {
    qps?: string;
    storage?: string;
    latency?: string;
  };
  keyComponents?: string[];
  optimalComplexity?: {
    time: string;
    space: string;
  };
  commonEdgeCases: string[];
  escalationPrompts: string[];
}

export interface TranscriptEntry {
  id: string;
  speaker: 'ai' | 'user' | 'system';
  text: string;
  timestamp: string; // e.g. "02:15"
  seconds: number;
  isBackchannel?: boolean;
}

export interface RubricScore {
  score: number; // 0 - 100
  rating: 'Exceptional' | 'Strong' | 'Adequate' | 'Needs Work' | 'Poor';
  justification: string;
}

export interface KeyMomentHighlight {
  timestamp: string;
  quote: string;
  tag: 'Positive' | 'Critical Mistake' | 'Missed Edge Case' | 'Strong Communication' | 'Good Clarification';
  analysis: string;
}

export interface FeedbackReport {
  overallScore: number;
  overallGrade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';
  summary: string;
  rubric: {
    clarifyingQuestions: RubricScore & { askedQuestions: boolean };
    communicationThinkingOutLoud: RubricScore;
    solutionCorrectness: RubricScore;
    complexityAnalysis: RubricScore;
    edgeCaseCoverage: RubricScore;
    escalationHandling: RubricScore;
  };
  keyMoments: KeyMomentHighlight[];
  strengths: string[];
  areasForImprovement: string[];
  suggestedActionableTip: string;
}

export type InterviewPhase = 
  | 'setup' 
  | 'intro_clarification' 
  | 'working' 
  | 'complexity_discussion' 
  | 'escalation_twist' 
  | 'completed';

export interface InterviewSessionConfig {
  mode: InterviewMode;
  problem: Problem;
  persona: Persona;
  userLanguage: string;
}
