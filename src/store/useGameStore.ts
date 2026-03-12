import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Plane {
  id: string;
  name: string;
  level: number;
  baseIncome: number;
  cost: number;
}

export interface GameState {
  coins: number;
  passiveIncomeRate: number;
  lastLogin: number;
  vip: boolean;
  referrals: number;
  tutorialCompleted: boolean;
  planes: Plane[];
  
  // Actions
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  upgradePlane: (planeId: string) => void;
  buyVip: () => void;
  addReferral: () => void;
  completeTutorial: () => void;
  claimIdleEarnings: () => number;
  watchAd: () => void;
}

const INITIAL_PLANES: Plane[] = [
  { id: 'p1', name: 'Paper Glider', level: 1, baseIncome: 1, cost: 50 },
  { id: 'p2', name: 'Propeller Plane', level: 0, baseIncome: 5, cost: 500 },
  { id: 'p3', name: 'Jet Fighter', level: 0, baseIncome: 25, cost: 5000 },
  { id: 'p4', name: 'Space Cruiser', level: 0, baseIncome: 100, cost: 50000 },
];

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      coins: 100,
      passiveIncomeRate: 1,
      lastLogin: Date.now(),
      vip: false,
      referrals: 0,
      tutorialCompleted: false,
      planes: INITIAL_PLANES,

      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      spendCoins: (amount) => {
        const state = get();
        if (state.coins >= amount) {
          set({ coins: state.coins - amount });
          return true;
        }
        return false;
      },

      upgradePlane: (planeId) => {
        const state = get();
        const plane = state.planes.find(p => p.id === planeId);
        if (!plane || state.coins < plane.cost) return;

        set((state) => {
          const planes = state.planes.map(p => {
            if (p.id === planeId) {
              const nextCost = Math.floor(p.cost * 1.5);
              return {
                ...p,
                level: p.level + 1,
                cost: nextCost,
              };
            }
            return p;
          });
          
          // Recalculate passive income
          const newRate = planes.reduce((acc, p) => acc + (p.level * p.baseIncome), 0) * (state.vip ? 1.5 : 1);
          
          return { 
            coins: state.coins - plane.cost,
            planes, 
            passiveIncomeRate: newRate 
          };
        });
      },

      buyVip: () => set((state) => {
        if (state.vip) return state;
        const newRate = state.planes.reduce((acc, p) => acc + (p.level * p.baseIncome), 0) * 1.5;
        return { vip: true, passiveIncomeRate: newRate };
      }),

      addReferral: () => set((state) => ({
        referrals: state.referrals + 1,
        coins: state.coins + 1000, // Bonus for referral
      })),

      completeTutorial: () => set({ tutorialCompleted: true }),

      claimIdleEarnings: () => {
        const state = get();
        const now = Date.now();
        const secondsPassed = Math.floor((now - state.lastLogin) / 1000);
        
        if (secondsPassed > 0 && state.passiveIncomeRate > 0) {
          // Cap idle earnings to 24 hours (86400 seconds)
          const effectiveSeconds = Math.min(secondsPassed, 86400);
          const earned = effectiveSeconds * state.passiveIncomeRate;
          
          set({
            coins: state.coins + earned,
            lastLogin: now,
          });
          return earned;
        }
        
        set({ lastLogin: now });
        return 0;
      },

      watchAd: () => set((state) => ({
        coins: state.coins + 250 * (state.vip ? 2 : 1)
      })),
    }),
    {
      name: 'cloudcash-storage',
      partialize: (state) => ({
        coins: state.coins,
        planes: state.planes,
        passiveIncomeRate: state.passiveIncomeRate,
        lastLogin: state.lastLogin,
        vip: state.vip,
        referrals: state.referrals,
        tutorialCompleted: state.tutorialCompleted,
      }),
    }
  )
);
