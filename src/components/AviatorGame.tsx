import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Plane, TrendingUp, AlertCircle } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export function AviatorGame() {
  const { coins, spendCoins, addCoins } = useGameStore();
  const [betAmount, setBetAmount] = useState(10);
  const [gameState, setGameState] = useState<'idle' | 'flying' | 'crashed' | 'cashed_out'>('idle');
  const [multiplier, setMultiplier] = useState(1.00);
  const [crashPoint, setCrashPoint] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  
  const planeControls = useAnimation();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    if (betAmount > coins || betAmount <= 0) return;
    
    spendCoins(betAmount);
    setGameState('flying');
    setMultiplier(1.00);
    
    // Determine crash point (weighted towards lower numbers for house edge)
    const rand = Math.random();
    let crash = 1.00;
    if (rand < 0.05) crash = 1.00; // Instant crash
    else if (rand < 0.5) crash = 1.00 + Math.random() * 1.00; // 1.01 - 2.00
    else if (rand < 0.8) crash = 2.00 + Math.random() * 3.00; // 2.01 - 5.00
    else if (rand < 0.95) crash = 5.00 + Math.random() * 5.00; // 5.01 - 10.00
    else crash = 10.00 + Math.random() * 40.00; // 10.01 - 50.00
    
    setCrashPoint(crash);

    planeControls.start({
      x: [0, 100, 200],
      y: [0, -50, -150],
      rotate: [0, -15, -30],
      transition: { duration: 10, ease: "linear" }
    });

    let currentMult = 1.00;
    intervalRef.current = setInterval(() => {
      currentMult += 0.01 * (currentMult * 0.5); // Accelerating curve
      
      if (currentMult >= crash) {
        handleCrash(crash);
      } else {
        setMultiplier(currentMult);
      }
    }, 50);
  };

  const handleCrash = (finalMult: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setGameState('crashed');
    setMultiplier(finalMult);
    setHistory(prev => [finalMult, ...prev].slice(0, 10));
    planeControls.stop();
    planeControls.start({
      y: 200,
      rotate: 90,
      opacity: 0,
      transition: { duration: 0.5 }
    });
  };

  const cashOut = () => {
    if (gameState !== 'flying') return;
    
    if (intervalRef.current) clearInterval(intervalRef.current);
    setGameState('cashed_out');
    const winAmount = Math.floor(betAmount * multiplier);
    addCoins(winAmount);
    setHistory(prev => [multiplier, ...prev].slice(0, 10));
    
    planeControls.start({
      x: 300,
      y: -200,
      opacity: 0,
      transition: { duration: 1 }
    });
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const resetGame = () => {
    setGameState('idle');
    setMultiplier(1.00);
    planeControls.set({ x: 0, y: 0, rotate: 0, opacity: 1 });
  };

  return (
    <div className="flex flex-col h-full p-4 gap-4">
      {/* History Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {history.map((mult, i) => (
          <div 
            key={i} 
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold whitespace-nowrap ${
              mult >= 2.0 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 
              'bg-zinc-800 text-zinc-400 border border-zinc-700'
            }`}
          >
            {mult.toFixed(2)}x
          </div>
        ))}
        {history.length === 0 && (
          <div className="text-zinc-500 text-xs italic px-2 py-1">No flight history yet</div>
        )}
      </div>

      {/* Game Area */}
      <div className="relative flex-1 bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden flex flex-col items-center justify-center shadow-inner">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        {/* Multiplier Display */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center">
          <div className={`text-6xl font-black font-mono tracking-tighter ${
            gameState === 'crashed' ? 'text-red-500' : 
            gameState === 'cashed_out' ? 'text-emerald-400' : 
            'text-white'
          }`}>
            {multiplier.toFixed(2)}x
          </div>
          {gameState === 'crashed' && (
            <div className="text-red-500 font-bold uppercase tracking-widest mt-2 flex items-center justify-center gap-1">
              <AlertCircle className="w-4 h-4" /> Flew Away
            </div>
          )}
          {gameState === 'cashed_out' && (
            <div className="text-emerald-400 font-bold uppercase tracking-widest mt-2">
              Cashed Out! +{Math.floor(betAmount * multiplier)}
            </div>
          )}
        </div>

        {/* Plane Animation */}
        <div className="absolute bottom-1/4 left-1/4">
          <motion.div animate={planeControls} className="relative z-20">
            <Plane className={`w-12 h-12 ${
              gameState === 'crashed' ? 'text-red-500' : 'text-emerald-400'
            } fill-current drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]`} />
            {gameState === 'flying' && (
              <motion.div 
                className="absolute top-1/2 right-full w-32 h-1 bg-gradient-to-r from-transparent to-emerald-400/50 -translate-y-1/2 origin-right"
                animate={{ scaleX: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
              />
            )}
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-zinc-800/50 p-4 rounded-3xl border border-white/5 backdrop-blur-sm">
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider mb-1 block">Bet Amount</label>
            <div className="flex items-center bg-zinc-900 rounded-xl border border-white/10 p-1">
              <button 
                onClick={() => setBetAmount(Math.max(10, betAmount - 10))}
                className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                disabled={gameState === 'flying'}
              >-</button>
              <input 
                type="number" 
                value={betAmount}
                onChange={(e) => setBetAmount(Number(e.target.value))}
                className="flex-1 bg-transparent text-center font-mono font-bold text-lg outline-none"
                disabled={gameState === 'flying'}
              />
              <button 
                onClick={() => setBetAmount(betAmount + 10)}
                className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                disabled={gameState === 'flying'}
              >+</button>
            </div>
            <div className="flex gap-2 mt-2">
              {[10, 50, 100, 'MAX'].map(val => (
                <button 
                  key={val}
                  onClick={() => setBetAmount(val === 'MAX' ? Math.floor(coins) : Number(val))}
                  disabled={gameState === 'flying'}
                  className="flex-1 py-1 bg-zinc-900 border border-white/5 rounded-lg text-xs font-mono text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>

        {gameState === 'idle' || gameState === 'crashed' || gameState === 'cashed_out' ? (
          <button 
            onClick={gameState === 'idle' ? startGame : resetGame}
            disabled={betAmount > coins || betAmount <= 0}
            className={`w-full py-4 rounded-2xl font-black text-lg uppercase tracking-wider transition-all shadow-lg ${
              betAmount > coins 
                ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed' 
                : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-1'
            }`}
          >
            {gameState === 'idle' ? 'Start Flight' : 'Next Round'}
          </button>
        ) : (
          <button 
            onClick={cashOut}
            className="w-full py-4 rounded-2xl font-black text-lg uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-1 transition-all"
          >
            Cash Out ({(betAmount * multiplier).toFixed(0)})
          </button>
        )}
      </div>
    </div>
  );
}
