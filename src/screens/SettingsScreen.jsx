import React, { useState } from 'react';
import { Shield, Fingerprint, Lock, Globe, KeyRound, Bell, RefreshCw, ChevronRight } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const SettingsScreen = ({ onOpenSeedModal }) => {
  const { activeNetwork, setActiveNetwork, addresses, refreshBalances } = useWallet();
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [passcodeEnabled, setPasscodeEnabled] = useState(true);

  const activeAddr = addresses[activeNetwork] || addresses.ethereum;

  return (
    <main className="flex-1 overflow-y-auto hide-scrollbar px-6 pb-28 z-10 relative">
      {/* Header */}
      <div className="mt-6 mb-5">
        <h1 className="text-xl font-extrabold text-gray-900">Multichain Settings</h1>
        <p className="text-xs text-gray-500 font-medium">BIP-39 Keys, RPC Nodes & Biometrics</p>
      </div>

      {/* Account Info */}
      <div className="glass-card-solid rounded-[28px] p-4 border border-white/80 shadow-md mb-5 flex items-center space-x-3">
        <img
          alt="User Avatar"
          className="w-11 h-11 rounded-full border-2 border-white/80 object-cover shadow-sm"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">Multichain Vault ({activeNetwork.toUpperCase()})</p>
          <p className="text-[11px] text-gray-500 font-mono truncate">{activeAddr}</p>
        </div>
        <button
          onClick={() => refreshBalances()}
          className="p-2 rounded-full bg-white/60 hover:bg-white text-gray-700 shadow-sm"
          title="Refresh On-Chain Balances"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Hardware Key Storage & Recovery Section */}
      <div className="mb-5 space-y-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Hardware Key Management</h2>
        <div 
          onClick={onOpenSeedModal}
          className="glass-card-solid rounded-[28px] p-4 border border-white/80 shadow-md flex items-center justify-between cursor-pointer hover:bg-white/60 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">BIP-39 Secret Recovery Phrase</p>
              <p className="text-[11px] text-gray-500">Export or backup 12-word seed phrase</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Security & Biometrics Section */}
      <div className="mb-5 space-y-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Security & Biometrics</h2>
        <div className="glass-card-solid rounded-[28px] p-4 space-y-4 border border-white/80 shadow-md">
          {/* Biometric Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Biometric Signing Gate</p>
                <p className="text-[11px] text-gray-500">Require Face ID / Touch ID for key access</p>
              </div>
            </div>
            <button
              onClick={() => setBiometricsEnabled(!biometricsEnabled)}
              className={`w-12 h-6 rounded-full transition-colors p-0.5 border ${
                biometricsEnabled ? 'bg-emerald-500 border-emerald-600' : 'bg-gray-300 border-gray-400'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  biometricsEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="h-px bg-white/60" />

          {/* Passcode Security */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-gray-100 text-gray-800 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Hardware Passcode PIN</p>
                <p className="text-[11px] text-gray-500">Master 4-digit PIN protection</p>
              </div>
            </div>
            <button
              onClick={() => setPasscodeEnabled(!passcodeEnabled)}
              className={`w-12 h-6 rounded-full transition-colors p-0.5 border ${
                passcodeEnabled ? 'bg-emerald-500 border-emerald-600' : 'bg-gray-300 border-gray-400'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  passcodeEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Network RPC Selection */}
      <div className="mb-5 space-y-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Network Selection</h2>
        <div className="glass-card-solid rounded-[28px] p-4 border border-white/80 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-cyan-100 text-cyan-700 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Active Blockchain Network</p>
                <p className="text-[11px] text-gray-500">Live RPC Provider</p>
              </div>
            </div>
            <select
              value={activeNetwork}
              onChange={(e) => setActiveNetwork(e.target.value)}
              className="bg-white/80 border border-gray-200 text-xs font-bold text-gray-900 py-1.5 px-3 rounded-xl cursor-pointer focus:outline-none capitalize"
            >
              <option value="ethereum">Ethereum</option>
              <option value="polygon">Polygon</option>
              <option value="arbitrum">Arbitrum</option>
              <option value="solana">Solana</option>
            </select>
          </div>
        </div>
      </div>
    </main>
  );
};
export default SettingsScreen;
