import React, { useEffect, useState } from 'react';
import { Icons } from './Icons.jsx';

export default function HallOfFame({ onSimulate, setRegexInput }) {
  const cases = [
    {
      id: 1,
      company: 'Cloudflare',
      icon: <Icons.Cloudflare />,
      date: '2019',
      impact: 'قطعی جهانی',
      duration: '۲۷ دقیقه',
      desc: 'در سال ۲۰۱۹، یک آپدیت کوچک در قوانین فایروال (WAF) باعث شد CPU تمام سرورهای کلودفلر در سراسر جهان به ۱۰۰٪ برسد.',
      regex: '.*(?:.*=.*)',
      killerInput: 'x=x',
      analysis:
        'مشکل استفاده از `.*` (هر چیزی) داخل یک گروه تکرارشونده بود. وقتی رشته با الگو مچ نمی‌شد، موتور Regex میلیاردها حالت بازگشتی را چک می‌کرد.',
      fix: 'حذف تکرارهای تو در تو.',
      color: 'text-orange-400',
      bg: 'from-orange-500/10 to-transparent',
      border: 'border-orange-500/20',
    },
    {
      id: 2,
      company: 'Stack Overflow',
      icon: <Icons.StackOverflow />,
      date: '2016',
      impact: 'دان ۳۴ دقیقه‌ای',
      duration: '۳۴ دقیقه',
      desc: 'یک کاربر بدجنس کدی با ۲۰,۰۰۰ فاصله خالی پست کرد. موتور Regex وارد حلقه مرگ شد.',
      regex: '^[\\s\\u200c]+|[\\s\\u200c]+$',
      killerInput: '                    ',
      analysis:
        'استفاده از عملگر OR (`|`) بین دو گروه تکرارشونده از `\\s` (فاصله) باعث ابهام شدید در ماشین NFA شد.',
      fix: 'بازنویسی Regex بدون ابهام.',
      color: 'text-yellow-400',
      bg: 'from-yellow-500/10 to-transparent',
      border: 'border-yellow-500/20',
    },
    {
      id: 3,
      company: 'Moment.js',
      icon: <Icons.Moment />,
      date: '2017',
      impact: 'آسیب‌پذیری CVE',
      duration: 'پچ فوری',
      desc: 'کتابخانه Moment.js در اعتبارسنجی تاریخ آسیب‌پذیر بود.',
      regex: '(\\d*)*',
      killerInput: '1111...',
      analysis: 'کلاسیک‌ترین مثال Star Height: تکرارِ تکرار.',
      fix: 'محدود کردن طول ورودی.',
      color: 'text-emerald-400',
      bg: 'from-emerald-500/10 to-transparent',
      border: 'border-emerald-500/20',
    },
    {
      id: 4,
      company: 'User-Agent',
      icon: <Icons.Chrome />,
      date: 'Common',
      impact: 'حمله DoS',
      duration: 'متغیر',
      desc: 'بسیاری از UA Parser ها در برابر رشته‌های طولانی ضعیف هستند.',
      regex: '(A+)+B',
      killerInput: 'AAAA...X',
      analysis: 'حتی پترن‌های کوتاه هم اگر تکرار تو در تو داشته باشند، کشنده هستند.',
      fix: 'استفاده از Atomic Groups.',
      color: 'text-blue-400',
      bg: 'from-blue-500/10 to-transparent',
      border: 'border-blue-500/20',
    },
  ];

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const next = () => {
    setIndex((p) => (p + 1) % cases.length);
    setProgress(0);
  };
  const prev = () => {
    setIndex((p) => (p - 1 + cases.length) % cases.length);
    setProgress(0);
  };

  useEffect(() => {
    let timer;
    if (!isPaused) {
      timer = setInterval(() => {
        setProgress((old) => {
          if (old >= 100) {
            next();
            return 0;
          }
          return old + 0.8;
        });
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isPaused, index]);

  const current = cases[index];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.regex);
    } catch {
      // ignore
    }
    setRegexInput(current.regex);
  };

  return (
    <div className="mb-24">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-10 w-2 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full"></div>
        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          تالار مشاهیر <span className="text-cyan-400">ReDoS</span>
        </h2>
      </div>

      <div className="relative group w-full" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 blur-xl -z-10 rounded-3xl"></div>

        <div className="glass-panel glass-shimmer rounded-3xl p-8 md:p-12 relative overflow-hidden transition-all duration-500 border-t border-white/10">
          <div className="absolute bottom-0 right-0 h-1 bg-slate-800 w-full" dir="ltr">
            <div className="progress-bar-fill shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className={`p-5 rounded-2xl bg-gradient-to-br ${current.bg} border ${current.border} shadow-lg backdrop-blur-sm`}>
                  {current.icon}
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tighter mb-2">{current.company}</h3>
                  <div className="flex flex-wrap gap-3 text-sm font-mono">
                    <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/50 text-slate-400" dir="ltr">
                      {current.date}
                    </span>
                    <span className={`px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/20 ${current.color} font-bold`}>
                      {current.impact}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-slate-300 text-lg leading-relaxed font-light text-justify border-r-2 border-slate-700 pr-4">{current.desc}</p>

                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition duration-300">
                    <h4 className="text-cyan-400 font-bold text-sm mb-2 flex items-center gap-2 uppercase tracking-wider">
                      <Icons.Info /> تحلیل فنی
                    </h4>
                    <p className="text-slate-400 text-sm leading-6 text-justify">{current.analysis}</p>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
                    <div className="bg-emerald-500/20 p-1.5 rounded-full">
                      <Icons.Check />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-emerald-400">راه حل:</span>
                      <span className="text-slate-400">{current.fix}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div className="bg-black/40 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden relative group/code shadow-2xl">
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-3 border-b border-slate-700/50 flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <button type="button" onClick={handleCopy} className="text-slate-400 hover:text-white transition p-1 hover:bg-white/10 rounded">
                    <Icons.Copy />
                  </button>
                </div>

                <div className="p-8 relative">
                  <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
                  <span className="text-xs text-slate-500 font-mono mb-2 block uppercase tracking-widest">Vulnerable Pattern:</span>
                  <code className="text-xl md:text-2xl font-mono text-yellow-400 break-all block code-glow leading-relaxed" dir="ltr">
                    {current.regex}
                  </code>

                  <div className="mt-8 pt-6 border-t border-slate-700/50">
                    <span className="text-xs text-slate-500 font-mono mb-2 block uppercase tracking-widest">Killer Input:</span>
                    <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800 flex justify-between items-center group-hover/code:border-red-500/30 transition-colors">
                      <code className="text-sm text-cyan-300 font-mono truncate" dir="ltr">
                        {current.killerInput.substring(0, 30)}...
                      </code>
                      <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded shadow-lg shadow-red-500/20">DANGEROUS</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSimulate(current.regex)}
                className="w-full group/btn gaze-sheen relative overflow-hidden bg-white text-black font-bold py-5 px-6 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all transform hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-3">
                  <Icons.Zap />
                  <span className="tracking-wide">اجرای شبیه‌سازی زنده</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-6" dir="ltr">
          <button
            type="button"
            onClick={prev}
            className="p-4 bg-slate-900/50 border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 transition backdrop-blur-sm"
          >
            <Icons.Prev />
          </button>
          <button
            type="button"
            onClick={next}
            className="p-4 bg-slate-900/50 border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 transition backdrop-blur-sm"
          >
            <Icons.Next />
          </button>
        </div>
      </div>
    </div>
  );
}
