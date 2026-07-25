import React from 'react';
import { FeedbackReport as FeedbackReportType, TranscriptEntry, Problem, Persona } from '../types';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Sparkles, 
  MessageSquare, 
  RotateCcw, 
  Download, 
  ArrowRight,
  Brain,
  Layers,
  HelpCircle,
  FileCode2,
  Share2
} from 'lucide-react';

interface FeedbackReportProps {
  report: FeedbackReportType;
  transcript: TranscriptEntry[];
  problem: Problem;
  persona: Persona;
  onRestart: () => void;
}

export const FeedbackReportView: React.FC<FeedbackReportProps> = ({
  report,
  transcript,
  problem,
  persona,
  onRestart
}) => {
  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'from-emerald-500 to-teal-400 text-emerald-300 border-emerald-500/40';
    if (grade.startsWith('B')) return 'from-blue-500 to-indigo-400 text-indigo-300 border-indigo-500/40';
    if (grade.startsWith('C')) return 'from-amber-500 to-yellow-400 text-amber-300 border-amber-500/40';
    return 'from-rose-500 to-red-400 text-rose-300 border-rose-500/40';
  };

  const rubricItems = [
    {
      title: 'Clarifying Questions',
      key: 'clarifyingQuestions',
      data: report.rubric.clarifyingQuestions,
      extra: report.rubric.clarifyingQuestions.askedQuestions ? 'Asked Questions: YES' : 'Asked Questions: NO (Jumped to code early)'
    },
    {
      title: 'Communication & Thinking Out Loud',
      key: 'communicationThinkingOutLoud',
      data: report.rubric.communicationThinkingOutLoud
    },
    {
      title: 'Correctness of Solution',
      key: 'solutionCorrectness',
      data: report.rubric.solutionCorrectness
    },
    {
      title: 'Complexity Analysis Accuracy',
      key: 'complexityAnalysis',
      data: report.rubric.complexityAnalysis
    },
    {
      title: 'Edge Case Coverage',
      key: 'edgeCaseCoverage',
      data: report.rubric.edgeCaseCoverage
    },
    {
      title: 'Handling of Follow-Up Escalation',
      key: 'escalationHandling',
      data: report.rubric.escalationHandling
    }
  ];

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ report, problem, persona, transcript }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `interview_report_${problem.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-10 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interview Session Completed</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100">Performance Feedback Report</h1>
            <p className="text-xs text-slate-400">
              Problem: <span className="text-slate-200 font-semibold">{problem.title}</span> • Persona: <span className="text-slate-200 font-semibold">{persona.name}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-medium text-xs flex items-center gap-1.5 border border-slate-800"
            >
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>

            <button
              onClick={onRestart}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-950/50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Interview</span>
            </button>
          </div>
        </div>

        {/* Overall Score & Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Score Gauge */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 shadow-xl">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Overall Score</span>
            
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className={`text-5xl font-black bg-gradient-to-tr ${getGradeColor(report.overallGrade)} bg-clip-text text-transparent`}>
                {report.overallScore}
              </div>
              <span className="absolute bottom-2 text-xs font-mono text-slate-500">/ 100</span>
            </div>

            <div className={`px-4 py-1 rounded-full text-sm font-bold border ${getGradeColor(report.overallGrade)}`}>
              Grade: {report.overallGrade}
            </div>
          </div>

          {/* AI Executive Summary */}
          <div className="md:col-span-2 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                <Brain className="w-4 h-4 text-indigo-400" />
                <span>Executive Summary</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {report.summary}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200 space-y-1">
              <span className="font-bold flex items-center gap-1.5 text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" /> Top Recommendation
              </span>
              <p>{report.suggestedActionableTip}</p>
            </div>
          </div>
        </div>

        {/* Structured 6-Dimension Rubric Breakdown */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-2">
            Standard Interview Rubric Breakdown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rubricItems.map((item) => {
              const d = item.data;
              const barColor = 
                d.score >= 80 ? 'bg-emerald-500' :
                d.score >= 60 ? 'bg-indigo-500' :
                d.score >= 40 ? 'bg-amber-500' : 'bg-rose-500';

              return (
                <div key={item.key} className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-200">{item.title}</h3>
                    <span className="font-mono text-xs font-bold text-slate-300">{d.score}/100</span>
                  </div>

                  {/* Score Progress Bar */}
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${barColor}`} style={{ width: `${d.score}%` }} />
                  </div>

                  {item.extra && (
                    <div className="text-[11px] font-mono text-indigo-300 font-semibold bg-indigo-950/40 px-2.5 py-1 rounded w-fit">
                      {item.extra}
                    </div>
                  )}

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {d.justification}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timestamped Transcript Excerpts Highlighted */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <span>Key Moments & Timestamped Transcript Highlights</span>
          </h2>

          <div className="space-y-3">
            {report.keyMoments.map((km, idx) => {
              const tagBg = 
                km.tag === 'Positive' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                km.tag === 'Critical Mistake' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                km.tag === 'Missed Edge Case' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';

              return (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">{km.timestamp}</span>
                      <span className={`px-2.5 py-0.5 rounded border text-[11px] font-semibold ${tagBg}`}>
                        {km.tag}
                      </span>
                    </div>
                  </div>

                  <blockquote className="text-xs font-mono text-slate-200 bg-slate-950 p-2.5 rounded border border-slate-800/80 italic">
                    "{km.quote}"
                  </blockquote>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-300">Coach Critique:</strong> {km.analysis}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strengths & Areas for Improvement */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="p-5 rounded-xl bg-emerald-950/10 border border-emerald-500/20 space-y-3">
            <h3 className="font-bold text-sm text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Strengths Observed</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {report.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas for Improvement */}
          <div className="p-5 rounded-xl bg-rose-950/10 border border-rose-500/20 space-y-3">
            <h3 className="font-bold text-sm text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Areas for Next Improvement</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {report.areasForImprovement.map((a, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-center">
          <button
            onClick={onRestart}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            <span>Practice Another Problem</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
