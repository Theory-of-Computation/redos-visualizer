import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import ExplainerSection from './components/ExplainerSection.jsx';
import HallOfFame from './components/HallOfFame.jsx';
import MachineSimulator from './components/MachineSimulator.jsx';
import { Icons } from './components/Icons.jsx';
import { checkVulnerability } from './utils/regexEngine.js';

function useTypewriterTitle() {
  const fullA = 'ReDoS';
  const fullB = 'Visualizer';

  const [a, setA] = useState('');
  const [b, setB] = useState('');

  useEffect(() => {
    let cancelled = false;

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
      setA('');
      setB('');

      for (let i = 1; i <= fullA.length; i++) {
        if (cancelled) return;
        setA(fullA.slice(0, i));
        await sleep(110);
      }

      await sleep(180);

      for (let i = 1; i <= fullB.length; i++) {
        if (cancelled) return;
        setB(fullB.slice(0, i));
        await sleep(90);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const done = a.length === fullA.length && b.length === fullB.length;
  return { a, b, done };
}

export default function App() {
  const [regexInput, setRegexInput] = useState('(a+)+$');
  const [status, setStatus] = useState('idle');
  const [simInputLen, setSimInputLen] = useState(4);

  const { a: typedA, b: typedB } = useTypewriterTitle();

  const effectiveStatus = useMemo(() => checkVulnerability(regexInput), [regexInput]);

  useEffect(() => {
    setStatus(effectiveStatus);
  }, [effectiveStatus]);

  useEffect(() => {
    // Hide loader once React is mounted
    const loader = document.getElementById('loader');
    if (!loader) return;
    window.setTimeout(() => {
      loader.style.opacity = '0';
      window.setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 300);
  }, []);

  useLayoutEffect(() => {
    // Always start from the top (header) on refresh/navigation.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const scrollTop = () => window.scrollTo({ top: 0, left: 0 });
    scrollTop();
    // Extra nudges to beat late scroll restoration/layout shifts.
    requestAnimationFrame(scrollTop);
    window.setTimeout(scrollTop, 0);
    window.setTimeout(scrollTop, 50);
  }, []);

  const handleSimulate = (regex) => {
    setRegexInput(regex);
    setSimInputLen(4);
  };

  return (
    <div className="relative">
      <div className="orb orb--a bg-indigo-600 top-[-10%] right-[-5%] w-[500px] h-[500px]"></div>
      <div className="orb orb--b bg-fuchsia-600 bottom-[-10%] left-[-5%] w-[600px] h-[600px]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 relative z-10">
        <header className="mb-32 text-center relative">
          <div className="hero-glow absolute top-1/2 left-1/2 w-[600px] h-[200px] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none"></div>

          <h1 className="text-gradient-animate text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-400 mb-6 tracking-tight relative z-10 drop-shadow-lg" dir="ltr">
            <span>{typedA}</span>
            <span className="text-cyan-400"> </span>
            <span className="text-cyan-400">{typedB}</span>
            <span className="cursor-blink text-cyan-400">|</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed">
            شبیه‌ساز حملات <span className="text-white font-semibold">Regular Expression Denial of Service</span>
          </p>
        </header>

        <ExplainerSection />
        <HallOfFame onSimulate={handleSimulate} setRegexInput={setRegexInput} />

        <div className="grid grid-cols-1 gap-12 mb-20">
          <div className="glass-panel glass-shimmer rounded-3xl p-10 md:p-14 relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-500">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
              <Icons.Code />
            </div>

            <label className="block text-xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              عبارت منظم (Regex) را وارد کنید
            </label>

            <div className="relative group/input">
              <input
                type="text"
                value={regexInput}
                onChange={(e) => setRegexInput(e.target.value)}
                className="w-full bg-slate-950/60 border-2 border-slate-700 rounded-2xl p-8 text-3xl font-mono text-center text-white focus:border-cyan-500 focus:shadow-[0_0_50px_rgba(6,182,212,0.2)] transition-all outline-none placeholder-slate-700"
                dir="ltr"
                spellCheck={false}
                placeholder="Enter regex..."
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-600 group-hover/input:text-cyan-500 transition-colors">
                <Icons.Zap />
              </div>
            </div>

            <div className={`mt-10 transition-all duration-500 transform ${status !== 'idle' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {status === 'danger' ? (
                <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 flex items-center gap-6 shadow-[0_0_30px_rgba(239,68,68,0.1)] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2">
                  <div className="bg-red-500 p-4 rounded-xl text-white shadow-lg shadow-red-500/20">
                    <Icons.ShieldAlert />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">
                      وضعیت: <span className="text-red-400 drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]">VULNERABLE</span>
                    </h2>
                    <p className="text-slate-300">الگوی وارد شده دارای ساختار تکرار تو در تو یا ابهام در گراف ماشین است.</p>
                  </div>
                </div>
              ) : status === 'safe' ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 flex items-center gap-6 shadow-[0_0_30px_rgba(16,185,129,0.1)] backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2">
                  <div className="bg-emerald-500 p-4 rounded-xl text-white shadow-lg shadow-emerald-500/20">
                    <Icons.ShieldCheck />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">
                      وضعیت: <span className="text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]">SAFE</span>
                    </h2>
                    <p className="text-slate-300">هیچ الگوی خطرناک کلاسیکی در این عبارت یافت نشد.</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {status === 'danger' && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="flex flex-col items-center justify-center mb-10 mt-32">
              <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400 mb-4 drop-shadow-sm">
                Panic Lab (Attack Simulator)
              </h2>
              <p className="text-slate-400 text-lg">تست نفوذپذیری با افزایش طول ورودی</p>

              <div className="mt-10 bg-slate-900/80 px-10 py-6 rounded-3xl border border-slate-700 flex items-center gap-8 shadow-2xl backdrop-blur-xl gaze-sheen">
                <span className="text-slate-400 font-bold text-sm uppercase tracking-widest">Input Length (n):</span>
                <div className="relative group" dir="ltr">
                  <input
                    type="range"
                    min="2"
                    max="6"
                    value={simInputLen}
                    onChange={(e) => setSimInputLen(parseInt(e.target.value, 10))}
                    className="w-72 h-2"
                  />
                </div>
                <span className="font-mono text-2xl font-bold text-white bg-red-500 rounded-xl px-4 py-2 min-w-[50px] text-center shadow-[0_0_20px_rgba(239,68,68,0.4)]" dir="ltr">
                  {simInputLen}
                </span>
              </div>
            </div>

            <MachineSimulator inputLen={simInputLen} regexPattern={regexInput} />
          </div>
        )}

        <footer className="mt-40 text-center border-t border-slate-800/50 pt-16 pb-16">
          <div className="flex justify-center items-center gap-2 mb-4 opacity-50">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-slate-500"></div>
            <span className="text-slate-500 text-xs uppercase tracking-[0.3em]">Project Credits</span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-slate-500"></div>
          </div>
          <p className="text-slate-400 text-sm font-light">زمستان ۱۴۰۴ | پروژه درس نظریه زبان ماشین</p>
          
        </footer>
      </div>
    </div>
  );
}
