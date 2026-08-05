import React from 'react';
import { History, ChevronDown, Globe } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const Header = ({ onOpenHistory, onOpenSeedModal, unreadCount = 0 }) => {
  const { activeNetwork, setActiveNetwork, activeAddress } = useWallet();

  const truncatedAddress = activeAddress
    ? `${activeAddress.slice(0, 6)}...${activeAddress.slice(-4)}`
    : '0x000...0000';

  const networkBadges = {
    ethereum: { name: 'ETH', color: 'bg-indigo-600' },
    polygon: { name: 'MATIC', color: 'bg-purple-600' },
    arbitrum: { name: 'ARB', color: 'bg-blue-500' },
    solana: { name: 'SOL', color: 'bg-emerald-600' }
  };

  return (
    <header className="flex justify-between items-center px-6 mt-4 z-10 relative">
      {/* Profile Avatar & Seed Vault Trigger */}
      <div 
        onClick={onOpenSeedModal}
        className="relative cursor-pointer hover:scale-105 transition-transform" 
        title="View Seed Recovery Phrase"
      >
        <img
          alt="User Avatar"
          className="w-10 h-10 rounded-full border-2 border-white/80 object-cover shadow-sm"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
        />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white/80 shadow-sm animate-pulse">
            {unreadCount}
          </div>
        )}
      </div>

      {/* Network & Wallet Selector Pill */}
      <div className="glass-card flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full shadow-sm border border-white/70">
        <select
          value={activeNetwork}
          onChange={(e) => setActiveNetwork(e.target.value)}
          className="bg-transparent text-xs font-bold text-gray-900 focus:outline-none cursor-pointer pr-1 uppercase"
        >
          <option value="ethereum">ETH</option>
          <option value="polygon">MATIC</option>
          <option value="arbitrum">ARB</option>
          <option value="solana">SOL</option>
        </select>
        <div className="h-3 w-px bg-gray-300" />
        <span className="text-[11px] font-mono font-bold text-gray-800">{truncatedAddress}</span>
      </div>

      {/* Transaction History Button */}
      <button 
        onClick={onOpenHistory}
        className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:bg-white/60 transition-all relative shadow-sm"
        title="Multichain Transaction History"
      >
        <History className="w-5 h-5 text-gray-900" />
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white animate-pulse" />
      </button>
    </header>
  );
};
export default Header;
