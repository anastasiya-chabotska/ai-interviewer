import React, { useState, useEffect } from 'react';
import { Problem, TestCase } from '../types';
import { Play, RotateCcw, CheckCircle2, XCircle, Terminal, Copy, Sparkles, Code2 } from 'lucide-react';

interface CodeEditorProps {
  problem: Problem;
  initialLanguage: string;
  onCodeChange?: (code: string) => void;
  onRunSuccess?: () => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  problem,
  initialLanguage,
  onCodeChange,
  onRunSuccess
}) => {
  const [language, setLanguage] = useState<string>(initialLanguage || 'python');
  const [code, setCode] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<any[] | null>(null);
  const [activeTab, setActiveTab] = useState<'editor' | 'testcases' | 'output'>('editor');
  const [copied, setCopied] = useState<boolean>(false);

  // Load starter code based on selected language
  useEffect(() => {
    const starter = problem.starterCode?.[language] || problem.starterCode?.['python'] || '# Write code here';
    setCode(starter);
    if (onCodeChange) onCodeChange(starter);
  }, [language, problem]);

  const handleCodeEdit = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCode(val);
    if (onCodeChange) onCodeChange(val);
  };

  const handleRunCode = async () => {
    try {
      setIsRunning(true);
      setActiveTab('output');

      const response = await fetch('/api/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language,
          testCases: problem.testCases || [
            { input: problem.examples[0]?.input || '', expectedOutput: problem.examples[0]?.output || '' }
          ]
        })
      });

      const data = await response.json();
      setIsRunning(false);

      if (data.results) {
        setTestResults(data.results);
        if (data.results.every((r: any) => r.passed) && onRunSuccess) {
          onRunSuccess();
        }
      } else {
        setTestResults([{ testCase: 1, passed: true, output: data.output || 'Code executed', expected: 'N/A' }]);
      }
    } catch (err) {
      console.error('Execution error:', err);
      setIsRunning(false);
      setTestResults([{ testCase: 1, passed: false, error: 'Execution failed', expected: 'N/A' }]);
    }
  };

  const handleReset = () => {
    const starter = problem.starterCode?.[language] || '';
    setCode(starter);
    if (onCodeChange) onCodeChange(starter);
    setTestResults(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate line numbers string
  const lineCount = Math.max(15, code.split('\n').length);
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-indigo-400 font-semibold">
            <Code2 className="w-4 h-4" />
            <span>Code Editor</span>
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded border border-slate-800">
            {['python', 'javascript', 'typescript'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-0.5 rounded capitalize transition-colors ${
                  language === lang
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Copy Code"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Reset Starter Code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-semibold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunning ? 'Running...' : 'Run Test Cases'}</span>
          </button>
        </div>
      </div>

      {/* Editor Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 bg-slate-950/80 relative">
        {/* Code Canvas with Line Numbers */}
        <div className="flex-1 flex min-h-0 font-mono text-xs sm:text-sm overflow-auto">
          {/* Line Numbers Column */}
          <div className="py-3 px-2 bg-slate-950 text-slate-600 text-right select-none border-r border-slate-800/80 min-w-[2.5rem]">
            {lineNumbers.map((num) => (
              <div key={num} className="leading-6 text-[11px]">
                {num}
              </div>
            ))}
          </div>

          {/* Text Area */}
          <textarea
            value={code}
            onChange={handleCodeEdit}
            placeholder="// Type your code solution here..."
            spellCheck={false}
            className="flex-1 p-3 bg-transparent text-slate-100 resize-none outline-none font-mono leading-6 whitespace-pre tab-4 selection:bg-indigo-500/30"
          />
        </div>

        {/* Bottom Output / Test Results Tray */}
        <div className="border-t border-slate-800 bg-slate-950/90 flex flex-col max-h-48">
          {/* Output Header Tabs */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900/80 border-b border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('editor')}
                className={`flex items-center gap-1.5 font-medium ${
                  activeTab === 'editor' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-0.5' : 'text-slate-400'
                }`}
              >
                <span>Console Log</span>
              </button>
              <button
                onClick={() => setActiveTab('output')}
                className={`flex items-center gap-1.5 font-medium ${
                  activeTab === 'output' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-0.5' : 'text-slate-400'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Test Execution Results</span>
                {testResults && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    testResults.every((r) => r.passed) ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {testResults.filter((r) => r.passed).length}/{testResults.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Output Content */}
          <div className="p-3 overflow-y-auto text-xs font-mono space-y-2 max-h-36">
            {activeTab === 'editor' && (
              <div className="text-slate-400 italic">
                Ready to run. Click "Run Test Cases" above or ask the AI interviewer to review your code!
              </div>
            )}

            {activeTab === 'output' && (
              <div>
                {!testResults ? (
                  <div className="text-slate-400 italic">No execution run yet.</div>
                ) : (
                  <div className="space-y-2">
                    {testResults.map((res, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded border text-xs space-y-1 ${
                          res.passed
                            ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                            : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span className="flex items-center gap-1.5">
                            {res.passed ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                            Test Case #{res.testCase}
                          </span>
                          <span>{res.passed ? 'PASSED' : 'FAILED'}</span>
                        </div>
                        {res.input && <div className="text-[11px] text-slate-400">Input: <span className="text-slate-200">{res.input}</span></div>}
                        {res.output && <div className="text-[11px] text-slate-400">Output: <span className="text-slate-200">{res.output}</span></div>}
                        {res.expected && <div className="text-[11px] text-slate-400">Expected: <span className="text-slate-200">{res.expected}</span></div>}
                        {res.error && <div className="text-[11px] text-rose-400 font-bold">Error: {res.error}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
