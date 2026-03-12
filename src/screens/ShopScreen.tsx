import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Crown, PlaySquare, ShoppingBag, Coins, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

export function ShopScreen() {
  const { vip, buyVip, watchAd, addCoins } = useGameStore();
  const [adPlaying, setAdPlaying] = useState(false);

  const handleWatchAd = () => {
    setAdPlaying(true);
    setTimeout(() => {
      setAdPlaying(false);
      watchAd();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#34d399', '#fbbf24']
      });
    }, 3000); // Simulate 3s ad
  };

  const handleBuyCoins = (amount: number, price: string) => {
    // Simulate IAP
    addCoins(amount);
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#34d399', '#ffffff']
    });
  };

  return (
    <div className="p-4 flex flex-col gap-8 pb-24">
      {/* VIP Section */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Crown className="w-5 h-5 text-amber-400" /> Premium
        </h2>
        <div className={`relative overflow-hidden rounded-3xl p-6 border ${
          vip ? 'bg-amber-500/10 border-amber-500/30' : 'bg-zinc-900 border-white/5'
        }`}>
          {vip && (
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
          )}
          
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-amber-400 mb-1">VIP Pass</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  +50% Passive Income<br/>
                  2x Ad Rewards
                </p>
              </div>
              <Crown className={`w-12 h-12 ${vip ? 'text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]' : 'text-zinc-600'}`} />
            </div>
            
            <button
              onClick={buyVip}
              disabled={vip}
              className={`w-full py-4 rounded-2xl font-bold uppercase tracking-wider transition-all shadow-lg ${
                vip 
                  ? 'bg-amber-500/20 text-amber-400 cursor-default border border-amber-500/30' 
                  : 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-1'
              }`}
            >
              {vip ? 'Active Forever' : 'Unlock for $4.99'}
            </button>
          </div>
        </div>
      </section>

      {/* Free Rewards Section */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <PlaySquare className="w-5 h-5 text-emerald-400" /> Free Rewards
        </h2>
        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-4 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
              <PlaySquare className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold">Watch Ad</h3>
              <div className="text-sm text-zinc-400 font-mono flex items-center gap-1">
                <Coins className="w-3 h-3" />
                +{vip ? '500' : '250'} Coins
              </div>
            </div>
          </div>
          <button
            onClick={handleWatchAd}
            disabled={adPlaying}
            className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl border border-white/10 transition-colors"
          >
            {adPlaying ? 'Watching...' : 'Watch'}
          </button>
        </div>
      </section>

      {/* Coin Packs Section */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-blue-400" /> Coin Packs
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { coins: 10000, price: '$0.99', icon: Coins, color: 'text-zinc-400' },
            { coins: 50000, price: '$3.99', icon: Coins, color: 'text-emerald-400', popular: true },
            { coins: 150000, price: '$9.99', icon: Star, color: 'text-amber-400' },
            { coins: 500000, price: '$24.99', icon: Crown, color: 'text-purple-400' },
          ].map((pack, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleBuyCoins(pack.coins, pack.price)}
              className="bg-zinc-900 border border-white/5 rounded-3xl p-4 flex flex-col items-center text-center relative cursor-pointer hover:border-white/20 transition-colors"
            >
              {pack.popular && (
                <div className="absolute -top-3 bg-emerald-500 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg shadow-emerald-500/20">
                  Popular
                </div>
              )}
              <pack.icon className={`w-8 h-8 ${pack.color} mb-3`} />
              <div className="font-mono font-bold text-lg mb-1">{pack.coins.toLocaleString()}</div>
              <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{pack.price}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ad Modal Simulation */}
      <AnimatePresence>
        {adPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-6"
          >
            <div className="text-center">
              <PlaySquare className="w-16 h-16 text-zinc-500 animate-pulse mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Playing Ad...</h2>
              <p className="text-zinc-400">Please wait to receive your reward.</p>
              <div className="mt-8 w-48 h-2 bg-zinc-800 rounded-full overflow-hidden mx-auto">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3, ease: 'linear' }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
