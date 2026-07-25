import React, { useState, useEffect } from 'react';
import { InterviewMode, Problem, Persona, PersonaId } from '../types';
import { ALL_PROBLEMS, BLIND_75_PROBLEMS } from '../data/problems';
import { PERSONAS } from '../data/personas';
import { 
  Code2, 
  Network, 
  Sparkles, 
  Mic, 
  Monitor, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  Sliders,
  Volume2,
  Terminal,
  HelpCircle,
  Dices,
  Shuffle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SetupScreenProps {
  onStartInterview: (config: {
    mode: InterviewMode;
    problem: Problem;
    persona: Persona;
    userLanguage: string;
    useExternalScreenShare: boolean;
  }) => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStartInterview }) => {
  const [selectedMode, setSelectedMode] = useState<InterviewMode>('coding');
  const [selectedProblemId, setSelectedProblemId] = useState<string>('lru-cache');
  const [selectedPersonaId, setSelectedPersonaId] = useState<PersonaId>('neutral');
  const [userLanguage, setUserLanguage] = useState<string>('python');
  const [useExternalScreenShare, setUseExternalScreenShare] = useState<boolean>(false);
  
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Any' | 'Easy' | 'Medium' | 'Hard'>('Any');
  const [poolSource, setPoolSource] = useState<'blind75' | 'all'>('blind75');
  const [assignedRandomMsg, setAssignedRandomMsg] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 6;

  const [micTesting, setMicTesting] = useState<boolean>(false);
  const [micLevel, setMicLevel] = useState<number>(0);
  const [micGranted, setMicGranted] = useState<boolean | null>(null);

  // 1. Calculate base pool according to mode & poolSource
  const basePool = (selectedMode === 'coding' && poolSource === 'blind75')
    ? BLIND_75_PROBLEMS
    : ALL_PROBLEMS.filter((p) => p.mode === selectedMode);

  // 2. Filter base pool by difficulty
  const availableProblems = basePool.filter((p) => {
    if (selectedDifficulty === 'Any') return true;
    return p.difficulty === selectedDifficulty;
  });

  const totalPages = Math.ceil(availableProblems.length / ITEMS_PER_PAGE) || 1;
  const paginatedProblems = availableProblems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // When mode, poolSource, or difficulty changes, reset page and sync selected problem
  useEffect(() => {
    setCurrentPage(1);
    if (availableProblems.length > 0 && !availableProblems.some((p) => p.id === selectedProblemId)) {
      setSelectedProblemId(availableProblems[0].id);
    }
  }, [selectedMode, poolSource, selectedDifficulty]);

  const selectedProblem = ALL_PROBLEMS.find((p) => p.id === selectedProblemId) || availableProblems[0] || ALL_PROBLEMS[0];
  const selectedPersona = PERSONAS.find((p) => p.id === selectedPersonaId) || PERSONAS[1];

  const handlePickRandomProblem = () => {
    if (availableProblems.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableProblems.length);
    const picked = availableProblems[randomIndex];
    if (picked) {
      setSelectedProblemId(picked.id);

      // Auto-navigate to page containing picked problem
      const pickedIndex = availableProblems.findIndex((p) => p.id === picked.id);
      if (pickedIndex !== -1) {
        setCurrentPage(Math.floor(pickedIndex / ITEMS_PER_PAGE) + 1);
      }

      const isBlind75 = selectedMode === 'coding' && BLIND_75_PROBLEMS.some((b) => b.id === picked.id);
      const tagText = isBlind75 ? '🔥 Blind 75' : 'Bank';
      setAssignedRandomMsg(`🎲 Assigned (${tagText}): ${picked.title} (${picked.difficulty})`);
      setTimeout(() => {
        setAssignedRandomMsg(null);
      }, 6000);
    }
  };

  const handleTestMic = async () => {
    try {
      setMicTesting(true);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicGranted(true);
      
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let count = 0;
      const interval = setInterval(() => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
        count++;

        if (count > 30) {
          clearInterval(interval);
          stream.getTracks().forEach((t) => t.stop());
          audioCtx.close();
          setMicTesting(false);
        }
      }, 100);
    } catch (err) {
      console.error('Mic permission error:', err);
      setMicGranted(false);
      setMicTesting(false);
    }
  };

  const handleLaunch = () => {
    onStartInterview({
      mode: selectedMode,
      problem: selectedProblem,
      persona: selectedPersona,
      userLanguage,
      useExternalScreenShare
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Banner */}
      <div className="max-w-6xl w-full mx-auto space-y-8">
        <div className="text-center space-y-3 pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs sm:text-sm font-medium">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Gemini Live Native Audio • Real-Time AI Interviewer</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
            Interviewer
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Practice LeetCode coding & system design interviews out loud with a conversational AI coach. 
            Share your editor or whiteboard, talk through your thought process, and receive instant feedback.
          </p>
        </div>

        {/* Step 1: Mode Selection */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-xs flex items-center justify-center font-bold">1</span>
              Choose Interview Type
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedMode('coding')}
              className={`group p-5 rounded-xl border text-left transition-all duration-200 flex items-start gap-4 ${
                selectedMode === 'coding'
                  ? 'bg-indigo-950/40 border-indigo-500/80 ring-2 ring-indigo-500/20 shadow-lg shadow-indigo-950/50'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className={`p-3 rounded-lg ${selectedMode === 'coding' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'}`}>
                <Code2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-slate-100">Coding Interview</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">LeetCode Style</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Data structures, algorithms, space/time complexity analysis, and edge case coverage with an interactive code editor.
                </p>
              </div>
            </button>

            <button
              onClick={() => setSelectedMode('system_design')}
              className={`group p-5 rounded-xl border text-left transition-all duration-200 flex items-start gap-4 ${
                selectedMode === 'system_design'
                  ? 'bg-indigo-950/40 border-indigo-500/80 ring-2 ring-indigo-500/20 shadow-lg shadow-indigo-950/50'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className={`p-3 rounded-lg ${selectedMode === 'system_design' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'}`}>
                <Network className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-slate-100">System Design</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">Architecture</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Distributed systems, high availability, database partitioning, microservices, and interactive whiteboard diagramming.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Step 2: Problem Selection */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-xs flex items-center justify-center font-bold">2</span>
              Select Interview Problem
            </h2>
            <span className="text-xs text-slate-400">{availableProblems.length} Bank Prompts Available</span>
          </div>

          {/* Random Problem Generator Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-500/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shrink-0 mt-0.5">
                <Dices className="w-5 h-5 text-indigo-300 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    <span>Random Problem Assignment</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                      {selectedMode === 'coding' ? 'Blind 75 Ready' : 'System Design Bank'}
                    </span>
                  </h3>
                  {assignedRandomMsg && (
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 animate-pulse">
                      {assignedRandomMsg}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  {selectedMode === 'coding' ? (
                    <>Pick a complexity level to assign a random question directly from the <strong className="text-slate-200">Blind 75</strong> set or full bank.</>
                  ) : (
                    <>Pick a complexity level to assign a random architecture challenge from the System Design bank.</>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full lg:w-auto justify-between lg:justify-end shrink-0">
              {/* Pool Selector */}
              {selectedMode === 'coding' && (
                <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                  <button
                    onClick={() => setPoolSource('blind75')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1 ${
                      poolSource === 'blind75'
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>🔥 Blind 75</span>
                  </button>
                  <button
                    onClick={() => setPoolSource('all')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                      poolSource === 'all'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>All Bank</span>
                  </button>
                </div>
              )}

              {/* Difficulty Selector */}
              <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                {(['Any', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                      selectedDifficulty === diff
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>

              {/* Assign Button */}
              <button
                onClick={handlePickRandomProblem}
                disabled={availableProblems.length === 0}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95 shrink-0"
              >
                <Shuffle className="w-4 h-4 text-indigo-200" />
                <span>Assign Random</span>
              </button>
            </div>
          </div>

          {availableProblems.length === 0 ? (
            <div className="p-8 rounded-xl bg-slate-900/40 border border-slate-800 text-center space-y-3">
              <p className="text-slate-300 text-sm font-medium">
                No problems found matching difficulty <span className="font-bold text-indigo-400">{selectedDifficulty}</span> in <span className="font-bold text-amber-400">{poolSource === 'blind75' ? 'Blind 75' : 'Question Bank'}</span>.
              </p>
              <button
                onClick={() => setSelectedDifficulty('Any')}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md"
              >
                Reset Difficulty Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {paginatedProblems.map((p) => {
              const isSelected = p.id === selectedProblemId;
              const isBlind75 = BLIND_75_PROBLEMS.some((b) => b.id === p.id);
              const diffColor = 
                p.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                p.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-rose-500/10 text-rose-400 border-rose-500/20';

              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProblemId(p.id)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all duration-150 ${
                    isSelected
                      ? 'bg-indigo-950/30 border-indigo-500/80 ring-1 ring-indigo-500/30 shadow-md'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs px-2 py-0.5 rounded border font-medium ${diffColor}`}>
                          {p.difficulty}
                        </span>
                        {isBlind75 && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                            Blind 75
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400 font-mono">{p.category}</span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-100 line-clamp-1">{p.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {p.description.replace(/[\#\*]/g, '')}
                    </p>
                  </div>
                  
                  {isSelected && (
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-end text-xs text-indigo-400 font-medium gap-1">
                      <span>Selected</span>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 px-1 text-xs text-slate-400 bg-slate-900/30 p-3 rounded-xl border border-slate-800/80">
              <div className="text-slate-400 text-center sm:text-left">
                Showing <span className="font-semibold text-slate-200">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span>–<span className="font-semibold text-slate-200">{Math.min(currentPage * ITEMS_PER_PAGE, availableProblems.length)}</span> of <span className="font-semibold text-slate-200">{availableProblems.length}</span> problems
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 text-xs font-medium"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <div className="flex items-center gap-1 px-1 max-w-[200px] overflow-x-auto scrollbar-none">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                        currentPage === page
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 text-xs font-medium"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Programming Language Picker for Coding */}
          {selectedMode === 'coding' && (
            <div className="flex items-center gap-3 pt-1 text-sm bg-slate-900/30 p-3 rounded-lg border border-slate-800">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-300 font-medium">Preferred Code Language:</span>
              <div className="flex items-center gap-2">
                {['python', 'javascript', 'typescript'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setUserLanguage(lang)}
                    className={`px-3 py-1 rounded text-xs font-mono capitalize transition-colors ${
                      userLanguage === lang
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Interviewer Persona */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-xs flex items-center justify-center font-bold">3</span>
              Select AI Interviewer Style
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PERSONAS.map((persona) => {
              const isSelected = persona.id === selectedPersonaId;

              return (
                <button
                  key={persona.id}
                  onClick={() => setSelectedPersonaId(persona.id)}
                  className={`p-5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-indigo-950/40 border-indigo-500/80 ring-2 ring-indigo-500/20 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${persona.avatarBg} flex items-center justify-center text-white font-bold shadow-md`}>
                        {persona.id === 'friendly' ? 'S' : persona.id === 'neutral' ? 'A' : 'V'}
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
                    </div>

                    <div>
                      <h3 className="font-bold text-base text-slate-100">{persona.name}</h3>
                      <p className="text-xs text-indigo-300/80 font-medium">{persona.tagline}</p>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {persona.description}
                    </p>

                    <div className="space-y-1 pt-1">
                      {persona.traits.map((trait, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                          <div className="w-1 h-1 rounded-full bg-indigo-400" />
                          <span>{trait}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Device Hardware & Screen Share Prep */}
        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-semibold text-sm text-slate-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Microphone & Screen Share Options
            </h3>
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Ready for Live Stream
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mic Check */}
            <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mic className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-200">Microphone Check</span>
                </div>
                <button
                  onClick={handleTestMic}
                  disabled={micTesting}
                  className="px-2.5 py-1 rounded text-xs bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 font-medium border border-indigo-500/30"
                >
                  {micTesting ? 'Testing...' : 'Test Mic'}
                </button>
              </div>

              {micGranted !== null && (
                <div className="flex items-center gap-2 text-xs">
                  {micGranted ? (
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mic Access Granted
                    </span>
                  ) : (
                    <span className="text-rose-400 font-medium flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" /> Please allow Mic permission
                    </span>
                  )}
                </div>
              )}

              {/* Volume Meter */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Input Volume Level</span>
                  <span>{micLevel}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-100"
                    style={{ width: `${micLevel}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Screen Share Mode Selector */}
            <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-200">Interview Workspace Mode</span>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="screenshare_mode"
                    checked={!useExternalScreenShare}
                    onChange={() => setUseExternalScreenShare(false)}
                    className="accent-indigo-500"
                  />
                  <span>Built-in Interactive Code / Whiteboard Canvas (Recommended)</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="screenshare_mode"
                    checked={useExternalScreenShare}
                    onChange={() => setUseExternalScreenShare(true)}
                    className="accent-indigo-500"
                  />
                  <span>Share External Desktop Screen / Window / Browser Tab</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action CTA Bar */}
      <div className="max-w-6xl w-full mx-auto mt-8 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-slate-500" />
          <span>Tip: Talk out loud continuously as you solve. The AI listens in real time!</span>
        </div>

        <button
          onClick={handleLaunch}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-indigo-950/80 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02]"
        >
          <span>Start AI Mock Interview</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
