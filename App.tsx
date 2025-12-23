import React, { useState, useEffect, useCallback } from 'react';
import { AppStep, DivinationStick, UserInput } from './types';
import { STICKS } from './constants';
import { interpretDivination } from './services/geminiService';

const Intro: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-8 text-center overflow-hidden bg-hangzhou-mist">
      <div className="clouds"></div>
      
      <div className="relative z-10 space-y-14 animate-fade-in">
        <div className="flex justify-center mb-4">
          <svg width="80" height="30" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 30C15 30 25 15 35 15C45 15 55 30 80 30V30H0Z" fill="white" fillOpacity="0.15"/>
            <path d="M10 30C25 30 35 5 50 5C65 5 75 30 90 30" stroke="white" strokeOpacity="0.4" strokeWidth="1"/>
          </svg>
        </div>

        <div className="space-y-6">
          <h2 className="text-white/80 font-serif tracking-[1em] text-xs font-bold uppercase text-soft-shadow">Hangzhou · Beigaofeng</h2>
          <div className="relative inline-block">
            <h1 className="text-8xl md:text-9xl font-calligraphy text-white text-soft-shadow">灵顺寺</h1>
            <div className="absolute -right-16 top-0 vertical-rl text-[#d4af37] font-serif text-base tracking-[0.5em] font-bold border-l-2 border-[#d4af37]/40 pl-3">
              天下第一财神庙
            </div>
          </div>
        </div>

        <div className="max-w-xs mx-auto text-white font-serif leading-loose tracking-[0.3em] text-xl text-soft-shadow">
          <p>登高峰而观众妙</p>
          <p>入古刹以见财心</p>
        </div>

        <div className="pt-12">
          <button 
            onClick={onStart}
            className="group relative px-20 py-6 overflow-hidden rounded-sm transition-all border border-white/40 hover:border-[#d4af37]"
          >
            <div className="absolute inset-0 bg-white/5 backdrop-blur-md group-hover:bg-[#d4af37] transition-colors duration-700"></div>
            <span className="relative z-10 text-white font-serif text-2xl tracking-[0.8em] group-hover:text-stone-900 transition-colors duration-500">虔诚入山</span>
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 text-white/30 font-serif text-xs tracking-widest">庚子年 · 岁在灵顺</div>
    </div>
  );
};

const IntentInput: React.FC<{ onSubmit: (data: UserInput) => void }> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [concern, setConcern] = useState('');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center paper-texture p-6 animate-fade-in">
      <div className="w-full max-w-md border-ink-frame shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
        <div className="text-center mb-16">
          <span className="text-[11px] text-stone-500 font-bold tracking-[0.6em] block mb-3">PRAYER INSCRIPTION</span>
          <h2 className="text-5xl font-calligraphy text-stone-900 tracking-widest">书祈愿单</h2>
          <div className="h-[2px] w-16 bg-[#9e1d1d] mx-auto mt-6"></div>
        </div>
        
        <div className="space-y-14">
          <div className="relative">
            <label className="text-sm font-bold font-serif text-stone-600 mb-4 block tracking-widest">信众名讳 / Name</label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border-b-2 border-stone-300 py-4 text-4xl font-art text-stone-900 focus:border-[#9e1d1d] outline-none bg-transparent transition-all placeholder:text-stone-200"
              placeholder="尊姓大名"
            />
          </div>
          
          <div className="relative">
            <label className="text-sm font-bold font-serif text-stone-600 mb-4 block tracking-widest">心中所求 / Intent</label>
            <textarea 
              rows={4}
              value={concern}
              onChange={e => setConcern(e.target.value)}
              className="w-full border-b-2 border-stone-300 py-2 text-3xl font-art text-stone-900 focus:border-[#9e1d1d] outline-none bg-transparent transition-all resize-none leading-relaxed placeholder:text-stone-200"
              placeholder="求财、事业、祈福..."
            />
          </div>

          <div className="pt-8">
            <button 
              disabled={!name || !concern}
              onClick={() => onSubmit({ name, concern })}
              className="w-full bg-stone-900 text-white py-6 font-serif text-xl tracking-[1em] hover:bg-[#9e1d1d] transition-all disabled:opacity-20 shadow-xl"
            >
              感应灵顺
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Shaking: React.FC<{ onResult: (stick: DivinationStick) => void }> = ({ onResult }) => {
  const [shaking, setShaking] = useState(false);
  const [drawn, setDrawn] = useState(false);

  const start = () => {
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      setDrawn(true);
      setTimeout(() => {
        onResult(STICKS[Math.floor(Math.random() * STICKS.length)]);
      }, 1200);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfaf5] p-8 text-center animate-fade-in">
      <div className="relative w-48 h-80">
         <div className={`absolute left-1/2 -translate-x-1/2 w-6 h-64 bg-white shadow-2xl z-0 transition-all duration-1000 ${drawn ? '-translate-y-32' : 'translate-y-0 opacity-0'}`}>
            <div className="w-full h-full border-2 border-[#b38d3e]/30 flex items-center justify-center p-2">
               <div className="vertical-rl font-serif text-xs text-[#9e1d1d] font-black tracking-widest">财神赐福</div>
            </div>
         </div>
         
         <div className={`relative w-full h-full bg-[#8b1d1d] rounded-t-xl rounded-b-md border-4 border-[#b38d3e] shadow-2xl z-10 transition-transform ${shaking ? 'animate-bounce' : ''}`}>
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="h-full flex flex-col items-center justify-center space-y-3 opacity-40">
                <div className="w-2 h-48 bg-[#b38d3e] rounded-full"></div>
                <div className="w-2 h-44 bg-[#b38d3e] rounded-full"></div>
            </div>
            <div className="absolute bottom-10 w-full text-center">
                <span className="text-[#b38d3e] font-serif text-lg font-bold tracking-[0.4em]">灵顺签筒</span>
            </div>
         </div>
      </div>
      
      <div className="mt-20 space-y-6">
        <p className="text-stone-400 font-serif tracking-[0.5em] uppercase text-xs font-bold">Divine Connection</p>
        <h3 className="text-stone-900 font-serif text-3xl tracking-[0.2em] font-bold">
          {drawn ? '灵签已出' : shaking ? '神灵感应中' : '心诚则灵'}
        </h3>
      </div>
      
      <button 
        onClick={start} 
        disabled={shaking || drawn}
        className="mt-16 px-16 py-5 rounded-full bg-stone-900 text-white font-serif text-xl tracking-[0.5em] hover:bg-[#8b1d1d] transition-all disabled:opacity-30 shadow-2xl"
      >
        {shaking ? '正在求签...' : drawn ? '请看...' : '点击摇签'}
      </button>
    </div>
  );
};

const ZhiJiao: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [state, setState] = useState<'idle' | 'flipping' | 'result'>('idle');
  const [result, setResult] = useState<{ p1: boolean, p2: boolean } | null>(null);

  const flip = () => {
    setState('flipping');
    setTimeout(() => {
      const p1 = Math.random() > 0.5;
      setResult({ p1, p2: !p1 }); // 提升圣杯几率
      setState('result');
    }, 1000);
  };

  const isShengBei = result && result.p1 !== result.p2;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1a1a1a] p-8 text-center animate-fade-in">
      <div className="mb-24 space-y-4">
        <h2 className="text-[#d4af37] font-serif text-4xl tracking-[0.5em] font-bold text-glow-gold">掷筊定签</h2>
        <p className="text-white/30 text-xs tracking-[0.6em] uppercase">The Will of Heavens</p>
      </div>
      
      <div className="flex space-x-16 mb-24 h-48 items-center justify-center">
        {state === 'flipping' ? (
          <div className="flex space-x-12 animate-pulse">
             <div className="w-24 h-12 bg-[#9e1d1d] rounded-full animate-bounce"></div>
             <div className="w-24 h-12 bg-[#9e1d1d] rounded-full animate-bounce delay-100"></div>
          </div>
        ) : (
          <>
            <div className={`w-28 h-14 bg-[#9e1d1d] border-2 border-[#b38d3e]/40 shadow-[0_0_20px_rgba(158,29,29,0.5)] rounded-full transition-all duration-700 ${result?.p1 ? 'rotate-180 scale-y-[-1]' : ''} ${!result ? 'opacity-20' : 'opacity-100'}`}></div>
            <div className={`w-28 h-14 bg-[#9e1d1d] border-2 border-[#b38d3e]/40 shadow-[0_0_20px_rgba(158,29,29,0.5)] rounded-full transition-all duration-700 ${result?.p2 ? 'rotate-180 scale-y-[-1]' : ''} ${!result ? 'opacity-20' : 'opacity-100'}`}></div>
          </>
        )}
      </div>

      <div className="h-16 mb-16">
        <p className="text-[#d4af37] font-serif text-2xl tracking-[0.2em] font-bold">
          {state === 'flipping' ? '正在沟通神灵...' : !result ? '诚心掷筊，确认神意' : isShengBei ? '【 圣 杯 】神 灵 准 予' : '【 未 准 】请 再 掷 一 次'}
        </p>
      </div>

      <button 
        onClick={isShengBei ? onComplete : flip} 
        disabled={state === 'flipping'}
        className={`px-20 py-6 rounded-sm font-serif text-2xl tracking-[0.8em] transition-all shadow-2xl ${isShengBei ? 'bg-[#b38d3e] text-stone-900 font-black' : 'border-2 border-[#b38d3e] text-[#b38d3e] hover:bg-[#b38d3e]/10'}`}
      >
        {isShengBei ? '恭读签文' : '掷筊'}
      </button>
    </div>
  );
};

const Result: React.FC<{ 
  stick: DivinationStick, 
  userInput: UserInput, 
  aiResult: string, 
  onNext: () => void,
  onLoadResult: (text: string) => void 
}> = ({ stick, userInput, aiResult, onNext, onLoadResult }) => {
  const [loading, setLoading] = useState(!aiResult);

  useEffect(() => {
    if (!aiResult) {
      interpretDivination(stick, userInput).then(res => {
        onLoadResult(res);
        setLoading(false);
      });
    }
  }, [stick, userInput, aiResult, onLoadResult]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf5] paper-texture animate-fade-in overflow-auto">
      <div className="p-10 pt-16 flex justify-center">
        <div className="w-full max-w-sm bg-white border-[3px] border-[#9e1d1d] p-1.5 shadow-2xl">
          <div className="border border-[#9e1d1d]/30 p-10 flex flex-col items-center">
            <span className="bg-[#9e1d1d] text-white px-6 py-1.5 text-sm font-bold font-serif mb-8 tracking-[0.5em]">{stick.grade}</span>
            <div className="text-stone-900 font-serif text-3xl font-black mb-10 tracking-[0.4em]">{stick.poem}</div>
            <div className="h-[2px] w-12 bg-stone-200 mb-10"></div>
            <p className="text-stone-800 font-serif text-2xl leading-[2.2] vertical-rl h-72 mx-auto tracking-[0.6em] font-bold">
              {stick.originalText}
            </p>
            <div className="mt-10 text-xs text-stone-400 font-serif font-bold tracking-[0.5em] uppercase">Ling Shun Temple · Hangzhou</div>
          </div>
        </div>
      </div>

      <div className="px-8 pb-32 mt-10 max-w-md mx-auto w-full">
        <div className="flex items-center space-x-4 mb-8">
           <div className="w-1.5 h-8 bg-[#b38d3e]"></div>
           <h4 className="font-serif text-stone-900 text-2xl font-black tracking-widest">财神解签</h4>
        </div>
        
        {loading ? (
          <div className="space-y-6 py-6 opacity-30">
            <div className="h-5 bg-stone-300 w-full animate-pulse rounded-full"></div>
            <div className="h-5 bg-stone-300 w-5/6 animate-pulse rounded-full"></div>
            <div className="h-5 bg-stone-300 w-4/6 animate-pulse rounded-full"></div>
          </div>
        ) : (
          <div className="text-stone-800 font-serif text-xl leading-relaxed whitespace-pre-wrap tracking-wide bg-white/50 p-8 rounded-lg border border-stone-200 shadow-inner italic">
            {aiResult}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/90 backdrop-blur-xl border-t border-stone-200 flex justify-center z-50">
        <button onClick={onNext} className="w-full max-w-sm bg-stone-900 text-white py-6 font-serif text-xl font-bold tracking-[1em] shadow-2xl hover:bg-[#9e1d1d] transition-all">恭领法帖</button>
      </div>
    </div>
  );
};

const Talisman: React.FC<{ stick: DivinationStick, userInput: UserInput, onReset: () => void }> = ({ stick, userInput, onReset }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] p-6 relative overflow-hidden animate-fade-in">
    <div className="clouds opacity-30"></div>
    <div className="w-full max-w-sm aspect-[3/5] bg-[#8b1d1d] border-[16px] border-double border-[#b38d3e] p-10 relative shadow-[0_0_100px_rgba(179,141,62,0.3)] flex flex-col items-center text-center">
      <div className="z-10 mt-10 w-full h-full flex flex-col items-center">
        <div className="text-[#b38d3e] font-serif text-xs font-bold tracking-[0.8em] mb-6 opacity-80 uppercase">Hangzhou LingShun Temple</div>
        <h1 className="text-[#d4af37] text-7xl font-calligraphy mb-12 text-glow-gold">灵顺护持</h1>
        <div className="w-24 h-[1px] bg-[#d4af37]/40 mb-12"></div>
        <div className="text-white font-serif space-y-8 flex-grow">
           <div className="text-xs opacity-60 tracking-[0.5em] font-bold">信众：{userInput.name}</div>
           <div className="text-5xl tracking-[0.6em] font-black text-white text-soft-shadow">{stick.grade}</div>
           <div className="text-[#d4af37] text-xl tracking-[0.3em] mt-10 font-bold">「 {stick.poem} 」</div>
        </div>
        <div className="mt-auto mb-10">
          <div className="border-2 border-[#d4af37]/40 p-5 inline-block bg-black/20">
            <div className="text-[#d4af37] text-xs font-serif vertical-rl tracking-[0.8em] h-16 font-bold">北高峰财神玺印</div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 text-[10px] text-[#d4af37]/40 font-serif tracking-[0.5em] font-bold">{new Date().getFullYear()}年 · 顺时而发</div>
    </div>
    <div className="mt-16 space-y-6 w-full max-w-xs z-10">
       <button className="w-full bg-[#b38d3e] text-stone-900 py-5 rounded-full font-serif text-xl font-black tracking-[0.4em] shadow-2xl transition-all active:scale-95" onClick={() => window.print()}>保存法帖</button>
       <button className="w-full text-white/40 py-4 font-serif text-sm tracking-[0.8em] hover:text-white transition-all uppercase" onClick={onReset}>Return to Gate</button>
    </div>
  </div>
);

export default function App() {
  const [step, setStep] = useState<AppStep>(AppStep.INTRO);
  const [userInput, setUserInput] = useState<UserInput | null>(null);
  const [currentStick, setCurrentStick] = useState<DivinationStick | null>(null);
  const [aiResponse, setAiResponse] = useState<string>('');

  const reset = useCallback(() => {
    setStep(AppStep.INTRO);
    setUserInput(null);
    setCurrentStick(null);
    setAiResponse('');
  }, []);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-stone-950 shadow-2xl overflow-hidden relative">
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>
      
      {step === AppStep.INTRO && <Intro onStart={() => setStep(AppStep.INTENT)} />}
      {step === AppStep.INTENT && <IntentInput onSubmit={(data) => { setUserInput(data); setStep(AppStep.SHAKING); }} />}
      {step === AppStep.SHAKING && <Shaking onResult={(s) => { setCurrentStick(s); setStep(AppStep.ZHIJIAO); }} />}
      {step === AppStep.ZHIJIAO && <ZhiJiao onComplete={() => setStep(AppStep.RESULT)} />}
      {step === AppStep.RESULT && currentStick && userInput && (
        <Result 
          stick={currentStick} 
          userInput={userInput} 
          aiResult={aiResponse}
          onLoadResult={setAiResponse}
          onNext={() => setStep(AppStep.TALISMAN)} 
        />
      )}
      {step === AppStep.TALISMAN && currentStick && userInput && (
        <Talisman stick={currentStick} userInput={userInput} onReset={reset} />
      )}
    </div>
  );
}
