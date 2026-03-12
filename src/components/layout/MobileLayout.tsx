import React, { useEffect, useState } from 'react';
import { Plane, ShoppingCart, Users, Play, Coins } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { motion, AnimatePresence } from 'motion/react';

interface MobileLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function MobileLayout({ children, activeTab, setActiveTab }: MobileLayoutProps) {
  const { coins, passiveIncomeRate, vip, claimIdleEarnings } = useGameStore();
  const [idleEarned, setIdleEarned] = useState(0);

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Claim idle earnings on mount
    const earned = claimIdleEarnings();
    if (earned > 0) {
      setIdleEarned(earned);
      
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('CloudCash', {
          body: `Your fleet earned ${Math.floor(earned).toLocaleString()} coins while you were away!`,
          icon: '/favicon.ico'
        });
      }
    }

    // Setup passive income interval
    const interval = setInterval(() => {
      useGameStore.getState().addCoins(passiveIncomeRate);
    }, 1000);

    return () => clearInterval(interval);
  }, [passiveIncomeRate, claimIdleEarnings]);

  const tabs = [
    { id: 'play', icon: Play, label: 'Play' },
    { id: 'missions', icon: Plane, label: 'Missions' },
    { id: 'shop', icon: ShoppingCart, label: 'Shop' },
    { id: 'referral', icon: Users, label: 'Invite' },
  ];

  return (
    <div className="flex justify-center bg-zinc-950 min-h-screen text-zinc-100 font-sans">
      <div className="w-full max-w-md bg-zinc-900 h-[100dvh] flex flex-col relative overflow-hidden shadow-2xl shadow-black/50">
        
        {/* Top Bar */}
        <header className="flex items-center justify-between p-4 bg-zinc-900/80 backdrop-blur-md z-10 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/20 p-2 rounded-xl">
              <Coins className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight">{Math.floor(coins).toLocaleString()}</div>
              <div className="text-xs text-zinc-400 font-mono">+{passiveIncomeRate}/s</div>
            </div>
          </div>
          {vip && (
            <div className="px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs font-bold tracking-wider uppercase">
              VIP Active
            </div>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-zinc-900/90 backdrop-blur-md border-t border-white/5 pb-safe pt-2 px-4 z-10">
          <div className="flex justify-between items-center pb-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${
                    isActive ? 'text-emerald-400 bg-emerald-500/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon className={`w-6 h-6 mb-1 ${isActive ? 'fill-emerald-400/20' : ''}`} />
                  <span className="text-[10px] font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Idle Earnings Modal */}
        <AnimatePresence>
          {idleEarned > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-zinc-800 border border-white/10 p-6 rounded-3xl w-full max-w-sm text-center shadow-2xl"
              >
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coins className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
                <p className="text-zinc-400 mb-6">Your fleet earned coins while you were away.</p>
                <div className="text-4xl font-bold text-emerald-400 mb-8 font-mono">
                  +{Math.floor(idleEarned).toLocaleString()}
                </div>
                <button
                  onClick={() => setIdleEarned(0)}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-colors"
                >
                  Claim Reward
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
