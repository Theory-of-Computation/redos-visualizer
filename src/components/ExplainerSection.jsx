import React, { useState } from 'react';
import { Icons } from './Icons.jsx';

export default function ExplainerSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-16 glass-panel glass-shimmer rounded-3xl overflow-hidden transition-all duration-300 hover:border-cyan-500/30 group">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex justify-between items-center p-8 bg-gradient-to-l from-transparent to-slate-900/50 hover:to-slate-900/80 transition-all gaze-sheen"
      >
        <div className="flex items-center gap-6">
          <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-2xl text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.2)] transition-shadow">
            <Icons.Info />
          </div>
          <div className="text-right">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              درسنامه تخصصی <span className="text-slate-500 font-light">|</span> از نظریه تا حمله
            </h3>
            <p className="text-slate-400 mt-2 font-light">تحلیل آکادمیک و معرفی ابزارهای تشخیص</p>
          </div>
        </div>
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-full border border-slate-700 bg-slate-800/50 transform transition duration-500 ${
            isOpen ? 'rotate-180 bg-cyan-500 text-white border-cyan-400' : 'text-slate-500'
          }`}
        >
          <Icons.ChevronDown />
        </div>
      </button>

      <div className={`transition-all duration-700 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-10 border-t border-slate-700/50 bg-slate-950/30 grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          <div className="bg-slate-900/60 rounded-2xl p-8 border border-slate-800 hover:border-blue-500/40 transition duration-300 hover:bg-slate-900/80 group/card">
            <h4 className="text-blue-400 font-bold mb-4 text-xl group-hover/card:text-blue-300 transition-colors">۱. عبارات منظم (Regex) چیست؟</h4>
            <p className="text-slate-300 text-sm leading-8 text-justify font-light">
              عبارات منظم ابزاری برای توصیف الگوهای متنی هستند. در درس نظریه زبان‌ها و ماشین‌ها، Regex معادل <b className="text-white">زبان‌های منظم (Regular Languages)</b>{' '}
              است. این زبان‌ها توسط ماشین‌های متناهی (Finite Automata) پذیرفته می‌شوند و ساده‌ترین کلاس در وراثت چامسکی محسوب می‌شوند.
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl p-8 border border-slate-800 hover:border-red-500/40 transition duration-300 hover:bg-slate-900/80 group/card">
            <h4 className="text-red-400 font-bold mb-4 text-xl group-hover/card:text-red-300 transition-colors">۲. حمله ReDoS چیست؟</h4>
            <p className="text-slate-300 text-sm leading-8 text-justify font-light">
              عبارت Regular Expression Denial of Service یک حمله از نوع "پیچیدگی الگوریتمی" است. مهاجم با ارسال یک ورودی خاص (معمولاً طولانی و تکراری) که با الگو تطابق ندارد، موتور Regex را وارد یک حلقه پردازشی سنگین می‌کند. این کار باعث اشغال ۱۰۰٪ پردازنده (CPU) می‌شود.
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl p-8 border border-slate-800 hover:border-orange-500/40 transition duration-300 hover:bg-slate-900/80 group/card">
            <h4 className="text-orange-400 font-bold mb-4 text-xl group-hover/card:text-orange-300 transition-colors">۳. چرا این اتفاق می‌افتد؟</h4>
            <p className="text-slate-300 text-sm leading-8 text-justify font-light">
              موتورهای Regex مدرن از الگوریتم جستجوی <b className="text-white">DFS (عمق اول)</b> استفاده می‌کنند. وقتی ماشین به یک "دو راهی" می‌رسد، یک مسیر را انتخاب کرده و وضعیت را ذخیره می‌کند. اگر جلوتر به بن‌بست بخورد، به عقب برمی‌گردد (Backtrack). در الگوهای آسیب‌پذیر، تعداد مسیرها{' '}
              <span className="text-yellow-400 font-mono bg-yellow-400/10 px-1 rounded">O(2^n)</span> است.
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl p-8 border border-slate-800 hover:border-purple-500/40 transition duration-300 hover:bg-slate-900/80 group/card">
            <h4 className="text-purple-400 font-bold mb-4 text-xl group-hover/card:text-purple-300 transition-colors">۴. ارتباط با DFA و NFA</h4>
            <p className="text-slate-300 text-sm leading-8 text-justify font-light">
              در تئوری، هر Regex می‌تواند به یک <b className="text-white">DFA</b> تبدیل شود که زمان اجرای آن خطی $O(n)$ است. اما در عمل، برای پشتیبانی از ویژگی‌هایی مثل Grouping، موتورها از <b className="text-white">NFA</b> با قابلیت Backtracking استفاده می‌کنند. ابهام (Ambiguity) در گراف NFA باعث انفجار حالت‌ها می‌شود.
            </p>
          </div>

          <div className="md:col-span-2 bg-gradient-to-r from-slate-900/60 to-slate-800/60 rounded-2xl p-8 border border-slate-700 hover:border-emerald-500/40 transition duration-300 group/card mt-4">
            <h4 className="text-emerald-400 font-bold mb-4 text-xl flex items-center gap-3">
              <Icons.Code /> ۵. چطور تشخیص دهیم؟ (معرفی کتابخانه‌ها)
            </h4>
            <p className="text-slate-300 text-sm leading-8 text-justify font-light">
              برای تشخیص خودکار این آسیب‌پذیری‌ها در پروژه‌های واقعی، از ابزارهای <b>Static Analysis</b> استفاده می‌شود. معروف‌ترین کتابخانه‌ها عبارتند از:
              <br />
              <span className="inline-block mt-2 mb-1 text-white font-bold">• کتابخانه safe-regex (Node.js):</span> که با بررسی "Star Height" میزان خطر را حدس می‌زند.
              <br />
              <span className="inline-block mb-1 text-white font-bold">• پلاگین eslint-plugin-clean-regex:</span> که در حین کدنویسی به شما هشدار می‌دهد.
              <br />
              <span className="text-slate-400 text-xs mt-2 block border-t border-slate-700 pt-2">
                * موتور پردازشی همین سایت نیز از یک <b>AST Parser</b> اختصاصی استفاده می‌کند که ساختار عبارت منظم را درختی کرده و حلقه‌های تودرتو را شناسایی می‌کند.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
