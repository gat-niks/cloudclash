import React from 'react';
import { motion } from 'motion/react';
import { Plane, Coins, Users, ShoppingCart } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';

export function TutorialModal() {
  const { tutorialCompleted, completeTutorial } = useGameStore();

  if (tutorialCompleted) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        className="bg-zinc-900 border border-white/10 p-8 rounded-[2rem] w-full max-w-sm shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl -mr-24 -mt-24"></div>
        
        <h2 className="text-3xl font-black mb-2 relative z-10">Welcome to<br/><span className="text-emerald-400">CloudCash</span></h2>
        <p className="text-zinc-400 mb-8 relative z-10 leading-relaxed">
          Your journey to passive income starts here. Let's get you familiar with the controls.
        </p>

        <div className="flex flex-col gap-6 mb-8 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Plane className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Play Aviator</h3>
              <p className="text-sm text-zinc-400">Bet coins and cash out before the plane flies away to multiply your earnings.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center shrink-0 border border-blue-500/20">
              <Coins className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Passive Income</h3>
              <p className="text-sm text-zinc-400">Upgrade your fleet in Missions to earn coins automatically, even while offline.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center shrink-0 border border-amber-500/20">
              <Users className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Invite Friends</h3>
              <p className="text-sm text-zinc-400">Share your referral code to earn massive coin bonuses instantly.</p>
            </div>
          </div>
        </div>

        <button
          onClick={completeTutorial}
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-lg rounded-2xl transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-1 relative z-10"
        >
          Start Earning
        </button>
      </motion.div>
    </div>
  );
}
