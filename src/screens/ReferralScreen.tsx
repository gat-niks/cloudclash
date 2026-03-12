import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Users, Copy, CheckCircle2, Share2, Coins } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

export function ReferralScreen() {
  const { referrals, addReferral } = useGameStore();
  const [copied, setCopied] = useState(false);
  const [simulating, setSimulating] = useState(false);

  const referralCode = "CLOUD" + Math.random().toString(36).substring(2, 6).toUpperCase();

  const handleCopy = () => {
    navigator.clipboard.writeText(`Join CloudCash and earn passive income! Use my code: ${referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const simulateReferral = () => {
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
      addReferral();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#34d399', '#ffffff']
      });
    }, 1500);
  };

  return (
    <div className="p-4 flex flex-col gap-6 pb-24">
      <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -mt-24"></div>
        
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10 border border-emerald-500/30">
          <Users className="w-8 h-8 text-emerald-400" />
        </div>
        
        <h2 className="text-2xl font-bold mb-2 relative z-10">Invite & Earn</h2>
        <p className="text-zinc-400 text-sm mb-6 relative z-10">
          Get 1,000 coins for every friend who joins using your code.
        </p>

        <div className="bg-zinc-950/50 rounded-2xl p-4 border border-white/5 relative z-10 flex items-center justify-between">
          <div className="text-left">
            <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider mb-1">Your Code</div>
            <div className="text-xl font-mono font-bold text-emerald-400">{referralCode}</div>
          </div>
          <button
            onClick={handleCopy}
            className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-colors"
          >
            {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-zinc-400" />}
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="w-full mt-4 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-1"
        >
          <Share2 className="w-5 h-5" />
          Share Link
        </button>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center justify-between">
          <span>Your Referrals</span>
          <span className="text-emerald-400 font-mono">{referrals}</span>
        </h3>
        
        <div className="flex flex-col gap-3">
          {referrals === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-sm italic">
              No friends invited yet.<br/>Share your code to start earning!
            </div>
          ) : (
            Array.from({ length: Math.min(referrals, 5) }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between bg-zinc-950/50 p-3 rounded-xl border border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Friend #{i + 1}</div>
                    <div className="text-xs text-zinc-500">Joined recently</div>
                  </div>
                </div>
                <div className="text-emerald-400 font-mono text-sm font-bold flex items-center gap-1">
                  +1,000 <Coins className="w-3 h-3" />
                </div>
              </motion.div>
            ))
          )}
          {referrals > 5 && (
            <div className="text-center text-xs text-zinc-500 font-bold uppercase tracking-wider mt-2">
              + {referrals - 5} more friends
            </div>
          )}
        </div>
      </div>

      {/* Developer Simulation Tool */}
      <div className="mt-8 pt-8 border-t border-white/5 text-center">
        <p className="text-xs text-zinc-600 mb-4 uppercase tracking-wider font-bold">Developer Tools</p>
        <button
          onClick={simulateReferral}
          disabled={simulating}
          className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-sm font-bold rounded-xl transition-colors border border-white/5"
        >
          {simulating ? 'Simulating...' : 'Simulate Referral'}
        </button>
      </div>
    </div>
  );
}
