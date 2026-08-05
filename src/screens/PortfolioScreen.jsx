import React from 'react';
import { ArrowDown, ArrowUp, Plus, Lock, MoreHorizontal, ShieldCheck, RefreshCw, Layers } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const PortfolioScreen = ({ onOpenSend, onOpenReceive, onOpenHistory, onOpenSeedModal }) => {
  const { activeNetwork, balances, addresses, refreshBalances } = useWallet();

  const assetList = [
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      amount: balances.ethereum,
      usdValue: `$${(parseFloat(balances.ethereum) * 3225).toFixed(2)} USD`,
      address: addresses.ethereum,
      chain: 'Ethereum Mainnet',
      bgColor: 'bg-indigo-600',
      symbolText: 'Ξ'
    },
    {
      id: 'polygon',
      name: 'Polygon',
      symbol: 'MATIC',
      amount: balances.polygon,
      usdValue: `$${(parseFloat(balances.polygon) * 0.52).toFixed(2)} USD`,
      address: addresses.polygon,
      chain: 'Polygon PoS',
      bgColor: 'bg-purple-600',
      symbolText: 'M'
    },
    {
      id: 'arbitrum',
      name: 'Arbitrum',
      symbol: 'ARB',
      amount: balances.arbitrum,
      usdValue: `$${(parseFloat(balances.arbitrum) * 0.85).toFixed(2)} USD`,
      address: addresses.arbitrum,
      chain: 'Arbitrum One',
      bgColor: 'bg-blue-500',
      symbolText: 'A'
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      amount: balances.solana,
      usdValue: `$${(parseFloat(balances.solana) * 142.5).toFixed(2)} USD`,
      address: addresses.solana,
      chain: 'Solana Mainnet',
      bgColor: 'bg-emerald-600',
      symbolText: 'S'
    }
  ];

  // Calculate total multichain net worth
  const totalNetWorthUsd = (
    parseFloat(balances.ethereum) * 3225 +
    parseFloat(balances.polygon) * 0.52 +
    parseFloat(balances.arbitrum) * 0.85 +
    parseFloat(balances.solana) * 142.5
  ).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <main className="flex-1 overflow-y-auto hide-scrollbar px-6 pb-28 z-10 relative">
      {/* Total Balance Section */}
      <section className="text-center mt-6 mb-7">
        <div className="flex justify-center items-center space-x-1 mb-1">
          <span className="text-xs font-bold text-gray-700 tracking-wide uppercase">Multichain Portfolio</span>
          <button onClick={() => refreshBalances()} className="text-gray-500 hover:text-black p-1" title="Refresh On-Chain Balances">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="text-[36px] font-extrabold text-gray-900 leading-none flex items-baseline justify-center space-x-1.5 drop-shadow-sm">
          <span>${totalNetWorthUsd}</span>
          <span className="text-[20px] text-gray-500 font-medium">USD</span>
        </div>
        <p className="text-[11px] text-emerald-700 font-semibold mt-1">
          Active Network: {activeNetwork.toUpperCase()} ({balances[activeNetwork]} {activeNetwork === 'solana' ? 'SOL' : activeNetwork === 'polygon' ? 'MATIC' : 'ETH'})
        </p>
      </section>

      {/* Action Buttons (Receive / Iridescent Plus / Send) */}
      <section className="flex justify-center items-center relative h-[60px] mb-8">
        <button 
          onClick={onOpenReceive}
          className="action-pill-left flex-1 h-full flex items-center justify-center text-white font-bold text-xs space-x-2 pr-7 shadow-lg active:scale-95 transition-transform"
        >
          <ArrowDown className="w-4 h-4" />
          <span>Receive</span>
        </button>

        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 p-1.5 glass-card rounded-full shadow-lg">
          <button 
            onClick={onOpenSend}
            className="w-14 h-14 rounded-full iridescent-btn flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            title="Send Multichain Asset"
          >
            <Plus className="w-6 h-6 text-gray-900 stroke-[2.5]" />
          </button>
        </div>

        <button 
          onClick={onOpenSend}
          className="action-pill-right flex-1 h-full flex items-center justify-center text-white font-bold text-xs space-x-2 pl-7 shadow-lg active:scale-95 transition-transform"
        >
          <span>Send</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </section>

      {/* Vault & Recovery Seed Section */}
      <section 
        onClick={onOpenSeedModal}
        className="glass-card rounded-[24px] p-4 flex items-center justify-between mb-6 shadow-sm border border-white/60 cursor-pointer hover:bg-white/50 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-200/80 shadow-inner rounded-xl flex items-center justify-center text-indigo-700">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-900 font-bold">BIP-39 HD Recovery Vault</p>
            <p className="text-[11px] text-gray-500 font-medium">Single 12-word seed for EVM & Solana</p>
          </div>
        </div>
        <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-200">
          Protected
        </span>
      </section>

      {/* Multichain Asset Cards Horizontal Scroll */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Multichain Chains & Balances</h2>
        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
          Real RPC Nodes
        </span>
      </div>

      <section className="flex space-x-3.5 overflow-x-auto hide-scrollbar pb-4 -mx-6 px-6">
        {assetList.map((asset) => (
          <div
            key={asset.id}
            className="glass-card-solid rounded-[32px] p-4 min-w-[210px] flex-shrink-0 flex flex-col justify-between h-[230px] border border-white/80 shadow-md hover:shadow-lg transition-all"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 ${asset.bgColor} rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md`}>
                  {asset.symbolText}
                </div>
                <div>
                  <span className="font-bold text-gray-900 text-xs block">{asset.name}</span>
                  <span className="text-[10px] text-gray-500 block">{asset.chain}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-baseline space-x-1 mb-1">
                <span className="text-2xl font-extrabold text-gray-900">{asset.amount}</span>
                <span className="text-sm font-semibold text-gray-500">{asset.symbol}</span>
              </div>
              <p className="text-xs text-gray-600 font-semibold">{asset.usdValue}</p>
              <p className="text-[10px] font-mono text-gray-400 truncate mt-1">
                {asset.address ? `${asset.address.slice(0, 6)}...${asset.address.slice(-4)}` : ''}
              </p>
            </div>

            <button 
              onClick={onOpenSend}
              className="w-full py-2.5 rounded-2xl bg-white/50 border border-white/70 shadow-sm text-xs font-bold text-gray-800 flex items-center justify-center space-x-1.5 hover:bg-white/80 transition-colors active:scale-95"
            >
              <ArrowUp className="w-3.5 h-3.5 text-gray-700" />
              <span>Send {asset.symbol}</span>
            </button>
          </div>
        ))}
      </section>

      {/* Security Engine Banner */}
      <div className="mt-2 glass-card rounded-2xl p-3 flex items-center space-x-3 border border-emerald-200/80 bg-emerald-50/40">
        <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
        <div className="text-[11px]">
          <p className="font-bold text-gray-900">Multichain Hardware Biometric Protection</p>
          <p className="text-gray-600">Keys derived via BIP-44 path & stored encrypted</p>
        </div>
      </div>
    </main>
  );
};
export default PortfolioScreen;
