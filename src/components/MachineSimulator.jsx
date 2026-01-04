import React, { useEffect, useRef, useState } from 'react';
import { getEvilChar } from '../utils/regexEngine.js';
import { Icons } from './Icons.jsx';

export default function MachineSimulator({ inputLen, regexPattern }) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  const evilChar = getEvilChar(regexPattern);
  const displayChar = evilChar === ' ' ? '␣' : evilChar;
  const totalSteps = Math.pow(2, inputLen);

  const generateGroups = (currentStep, n) => {
    const groups = [];
    let len = 0;

    for (let i = 0; i < n; i++) {
      len++;
      if ((currentStep >> i) & 1 || i === n - 1) {
        groups.push(len);
        len = 0;
      }
    }

    return groups;
  };

  const groups = generateGroups(step, inputLen);

  useEffect(() => {
    setStep(0);
    setIsFinished(false);
    setIsPlaying(false);
    if (containerRef.current) containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [inputLen, regexPattern]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setStep((p) => {
          if (p >= totalSteps - 1) {
            setIsPlaying(false);
            setIsFinished(true);
            return p;
          }
          return p + 1;
        });
      }, 200);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, totalSteps]);

  return (
    <div ref={containerRef} className="mt-16 glass-panel glass-shimmer rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[500px] border border-slate-700 shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 opacity-80"></div>

      {isFinished && (
        <div className="absolute inset-0 bg-slate-950/90 z-20 flex flex-col items-center justify-center animate-in fade-in backdrop-blur-md">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500 blur-2xl opacity-20 animate-pulse"></div>
            <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-3xl mb-6 animate-bounce relative z-10 text-red-500">
              <Icons.ShieldAlert />
            </div>
          </div>
          <h3 className="text-4xl font-black text-white mb-3 tracking-tight">System Crashed</h3>
          <p className="text-slate-400 mb-10 font-mono bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-800" dir="ltr">
            Total Backtracking Steps: <span className="text-red-400 font-bold">{totalSteps.toLocaleString()}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setIsFinished(false);
            }}
            className="flex items-center gap-3 bg-white text-black hover:bg-slate-200 px-8 py-4 rounded-xl font-bold transition shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <Icons.Refresh /> بازنشانی سیستم
          </button>
        </div>
      )}

      <div className="flex justify-center mb-12 -mt-2">
        <div className="inline-flex items-center gap-4 bg-slate-950/80 border border-slate-800 rounded-full px-8 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-md hover:border-cyan-500/30 transition-colors">
          <div className="flex items-center gap-2 order-last">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Processing:</span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
          </div>
          <code className="font-mono text-cyan-300 font-bold text-xl tracking-wide glow-text" dir="ltr">
            /{regexPattern}/
          </code>
        </div>
      </div>

      <div className="flex justify-between items-end mb-16 px-4">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-2xl text-white border border-slate-700 shadow-xl">
            <Icons.Brain />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">هسته پردازش ماشین</h3>
            <p className="text-sm text-slate-400 font-light">نمایش زنده وضعیت‌های NFA</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-2 tracking-widest">Execution Steps</div>
          <div className="font-mono text-4xl text-white font-bold tracking-tighter" dir="ltr">
            <span className="text-cyan-400">{step + 1}</span>
            <span className="text-slate-700 text-2xl mx-2">/</span>
            <span className="text-slate-600 text-2xl">{totalSteps}</span>
          </div>
        </div>
      </div>

      {/* Controls: keep in LTR so Prev/Next feel correct */}
      <div className="flex justify-center items-center gap-8 mb-16" dir="ltr">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          className="p-5 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 rounded-full text-white transition hover:scale-110 active:scale-95 gaze-sheen"
          aria-label="Previous step"
        >
          <Icons.Prev />
        </button>
        <button
          type="button"
          onClick={() => setIsPlaying((v) => !v)}
          className={`p-8 rounded-full text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 border-4 border-slate-900 gaze-sheen ${
            isPlaying ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'bg-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.4)]'
          }`}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Icons.Pause /> : <div className="pl-1"><Icons.Play /></div>}
        </button>
        <button
          type="button"
          onClick={() => setStep(Math.min(totalSteps - 1, step + 1))}
          className="p-5 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 rounded-full text-white transition hover:scale-110 active:scale-95 gaze-sheen"
          aria-label="Next step"
        >
          <Icons.Next />
        </button>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-3 p-10 bg-slate-950/40 rounded-3xl border border-slate-800/50 shadow-inner min-h-[150px]" dir="ltr">
        {groups.map((len, i) => (
          <div key={i} className="relative group animate-in zoom-in duration-300">
            <div className="border border-cyan-500/30 bg-cyan-500/10 rounded-xl px-4 py-3 text-2xl font-mono text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] group-hover:bg-cyan-500/20 group-hover:border-cyan-500/60 transition-all cursor-default">
              {Array(len).fill(displayChar).join('')}
            </div>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] text-cyan-300 opacity-0 group-hover:opacity-100 transition-all bg-slate-900 px-2 py-1 rounded border border-cyan-900/50 whitespace-nowrap z-10">
              Group {i + 1}
            </div>
          </div>
        ))}

        <div className={`danger-block ml-4 ${isFinished ? 'active animate-pulse' : ''}`}>X</div>
      </div>
    </div>
  );
}
