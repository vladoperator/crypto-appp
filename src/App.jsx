import React, { useState } from 'react';
import { WalletProvider, useWallet } from './context/WalletContext';
import LiquidBackground from './components/LiquidBackground';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import PortfolioScreen from './screens/PortfolioScreen';
import SwapScreen from './screens/SwapScreen';
import LiquidityScreen from './screens/LiquidityScreen';
import SettingsScreen from './screens/SettingsScreen';
import SendModal from './components/SendModal';
import ReceiveModal from './components/ReceiveModal';
import TransactionHistoryModal from './components/TransactionHistoryModal';
import SeedPhraseModal from './components/SeedPhraseModal';
import RealTimeNotificationToast from './components/RealTimeNotificationToast';
import { Signal, Wifi, Battery } from 'lucide-react';
import './polyfills';

function WalletAppContent() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSeedOpen, setIsSeedOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState(null);

  return (
    <div className="app-container">
      {/* Liquid Background */}
      <LiquidBackground />

      {/* Real-time Toast Notifications */}
      <RealTimeNotificationToast 
        notification={activeNotification} 
        onClose={() => setActiveNotification(null)} 
      />

      {/* Mobile Top Status Bar */}
      <div className="flex justify-between items-center px-6 pt-3 pb-1 text-xs font-bold text-gray-900 z-10">
        <span>9:41</span>
        <div className="notch" />
        <div className="flex space-x-1.5 items-center">
          <Signal className="w-3.5 h-3.5 fill-current" />
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4 fill-current" />
        </div>
      </div>

      {/* Header with Multichain Switcher */}
      <Header
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSeedModal={() => setIsSeedOpen(true)}
      />

      {/* Screen Views */}
      {activeTab === 'portfolio' && (
        <PortfolioScreen
          onOpenSend={() => setIsSendOpen(true)}
          onOpenReceive={() => setIsReceiveOpen(true)}
          onOpenHistory={() => setIsHistoryOpen(true)}
          onOpenSeedModal={() => setIsSeedOpen(true)}
        />
      )}

      {activeTab === 'swap' && (
        <SwapScreen />
      )}

      {activeTab === 'liquidity' && (
        <LiquidityScreen
          onOpenSend={() => setIsSendOpen(true)}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsScreen
          onOpenSeedModal={() => setIsSeedOpen(true)}
        />
      )}

      {/* Floating Bottom Navigation Bar */}
      <BottomNavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Interactive Modals */}
      <SendModal
        isOpen={isSendOpen}
        onClose={() => setIsSendOpen(false)}
      />

      <ReceiveModal
        isOpen={isReceiveOpen}
        onClose={() => setIsReceiveOpen(false)}
      />

      <TransactionHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />

      <SeedPhraseModal
        isOpen={isSeedOpen}
        onClose={() => setIsSeedOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <WalletProvider>
      <WalletAppContent />
    </WalletProvider>
  );
}

export default App;
