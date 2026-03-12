import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { Plane, ArrowUpCircle, Coins, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function MissionsScreen() {
  const { planes, coins, upgradePlane, passiveIncomeRate, vip } = useGameStore();

  return (
    <div className="p-4 flex flex-col gap-6 pb-24">
      <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <h2 className="text-2xl font-bold mb-1 relative z-10">Fleet Command</h2>
        <p className="text-zinc-400 text-sm mb-4 relative z-10">Upgrade planes to increase passive income.</p>
        
        <div className="flex items-center justify-between bg-zinc-950/50 rounded-2xl p-4 border border-white/5 relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/20 p-2 rounded-xl">
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm text-zinc-400 font-medium">Total Passive Income</div>
              <div className="text-xl font-bold font-mono text-emerald-400">
                {passiveIncomeRate}/s
                {vip && <span className="text-xs text-amber-400 ml-2 bg-amber-500/10 px-2 py-0.5 rounded-full">+50% VIP</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {planes.map((plane, index) => {
          const canAfford = coins >= plane.cost;
          const isUnlocked = plane.level > 0 || index === 0 || planes[index - 1].level > 0;

          if (!isUnlocked) {
            return (
              <div key={plane.id} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-4 flex items-center justify-center h-24 opacity-50">
                <div className="text-zinc-500 font-medium flex items-center gap-2">
                  <Plane className="w-4 h-4" /> Locked
                </div>
              </div>
            );
          }

          return (
            <motion.div 
              key={plane.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900 border border-white/5 rounded-3xl p-4 flex flex-col gap-4 relative overflow-hidden group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center border border-white/5 relative">
                    <Plane className="w-6 h-6 text-zinc-300" />
                    <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-zinc-950 text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                      Lv.{plane.level}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{plane.name}</h3>
                    <div className="text-sm text-zinc-400 font-mono flex items-center gap-1">
                      <Coins className="w-3 h-3" />
                      +{plane.baseIncome * (plane.level || 1)}/s
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => upgradePlane(plane.id)}
                disabled={!canAfford}
                className={`w-full py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  canAfford 
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 hover:border-white/20' 
                    : 'bg-zinc-950 text-zinc-600 border border-white/5 cursor-not-allowed'
                }`}
              >
                <ArrowUpCircle className="w-5 h-5" />
                <span>Upgrade</span>
                <span className="font-mono ml-auto flex items-center gap-1">
                  <Coins className="w-4 h-4" />
                  {plane.cost.toLocaleString()}
                </span>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
