/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MobileLayout } from './components/layout/MobileLayout';
import { AviatorGame } from './components/AviatorGame';
import { MissionsScreen } from './screens/MissionsScreen';
import { ShopScreen } from './screens/ShopScreen';
import { ReferralScreen } from './screens/ReferralScreen';
import { TutorialModal } from './components/TutorialModal';
import { useGameStore } from './store/useGameStore';

export default function App() {
  const [activeTab, setActiveTab] = useState('play');
  const { tutorialCompleted } = useGameStore();

  return (
    <>
      <MobileLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {activeTab === 'play' && <AviatorGame />}
        {activeTab === 'missions' && <MissionsScreen />}
        {activeTab === 'shop' && <ShopScreen />}
        {activeTab === 'referral' && <ReferralScreen />}
      </MobileLayout>
      {!tutorialCompleted && <TutorialModal />}
    </>
  );
}

