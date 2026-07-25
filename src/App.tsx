import React, { useState } from 'react';
import { InterviewMode, Problem, Persona, TranscriptEntry, FeedbackReport as FeedbackReportType } from './types';
import { SetupScreen } from './components/SetupScreen';
import { InterviewScreen } from './components/InterviewScreen';
import { FeedbackReportView } from './components/FeedbackReport';

export default function App() {
  const [sessionPhase, setSessionPhase] = useState<'setup' | 'interview' | 'feedback'>('setup');
  
  const [config, setConfig] = useState<{
    mode: InterviewMode;
    problem: Problem;
    persona: Persona;
    userLanguage: string;
    useExternalScreenShare: boolean;
  } | null>(null);

  const [feedbackReport, setFeedbackReport] = useState<FeedbackReportType | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);

  const handleStartInterview = (newConfig: {
    mode: InterviewMode;
    problem: Problem;
    persona: Persona;
    userLanguage: string;
    useExternalScreenShare: boolean;
  }) => {
    setConfig(newConfig);
    setSessionPhase('interview');
  };

  const handleEndInterview = (report: FeedbackReportType, finalTranscript: TranscriptEntry[]) => {
    setFeedbackReport(report);
    setTranscript(finalTranscript);
    setSessionPhase('feedback');
  };

  const handleRestart = () => {
    setSessionPhase('setup');
    setConfig(null);
    setFeedbackReport(null);
    setTranscript([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {sessionPhase === 'setup' && (
        <SetupScreen onStartInterview={handleStartInterview} />
      )}

      {sessionPhase === 'interview' && config && (
        <InterviewScreen
          mode={config.mode}
          problem={config.problem}
          persona={config.persona}
          userLanguage={config.userLanguage}
          useExternalScreenShare={config.useExternalScreenShare}
          onEndInterview={handleEndInterview}
          onExitWithoutReport={handleRestart}
        />
      )}

      {sessionPhase === 'feedback' && feedbackReport && config && (
        <FeedbackReportView
          report={feedbackReport}
          transcript={transcript}
          problem={config.problem}
          persona={config.persona}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
