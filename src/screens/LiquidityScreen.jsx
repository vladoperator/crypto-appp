import React, { useState } from 'react';
import { Droplets, TrendingUp, Plus, ArrowUpRight, Zap, PieChart } from 'lucide-react';

export const LiquidityScreen = ({ onOpenSend }) => {
  const [activeTab, setActiveTab] = useState('pools'); // 'pools', 'my-positions'

  const pools = [
    {
      id: 'sol-usdt',
      pair: 'SOL / USDT',
      apr: '24.8%',
      tvl: '$48.2M',
      volume: '$12.4M',
      myDeposit: '$28,450.00',
      badge: 'High Yield',
      icons: ['SOL', 'USDT']
    },
    {
      id: 'eth-usdc',
      pair: 'ETH / USDC',
      apr: '18.2%',
      tvl: '$74.1M',
      volume: '$14.2M',
      myDeposit: '$13,659.50',
      badge: 'Popular',
      icons: ['ETH', 'USDC']
    },
    {
      id: 'tea-sol',
      pair: 'TEA / SOL',
      apr: '42.1%',
      tvl: '$20.5M',
      volume: '$6.8M',
      myDeposit: '$0.00',
      badge: 'Boosted 2x',
      icons: ['TEA', 'SOL']
    }
  ];

  return (
    <main className="flex-1 overflow-y-auto hide-scrollbar px-6 pb-28 z-10 relative">
      {/* Top Header */}
      <div className="flex justify-between items-center mt-6 mb-5">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">Liquidity Pools</h1>
          <p className="text-xs text-gray-500 font-medium">Earn Yield on Liquid Assets</p>
        </div>
        <button 
          onClick={onOpenSend}
          className="px-3 py-2 glass-card rounded-2xl text-xs font-bold text-gray-900 flex items-center space-x-1 hover:bg-white/60 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Position</span>
        </button>
      </div>

      {/* Metrics Banner Cards */}
      <section className="grid grid-cols-2 gap-3 mb-5">
        <div className="glass-card-solid rounded-2xl p-3.5 border border-white/80 shadow-sm">
          <div className="flex items-center space-x-1.5 text-xs text-gray-500 mb-1">
            <PieChart className="w-3.5 h-3.5 text-indigo-600" />
            <span className="font-semibold">My Total Stake</span>
          </div>
          <p className="text-xl font-extrabold text-gray-900">$42,109.50</p>
          <span className="text-[10px] text-emerald-600 font-bold flex items-center mt-0.5">
            + $84.20 24h yield
          </span>
        </div>

        <div className="glass-card-solid rounded-2xl p-3.5 border border-white/80 shadow-sm">
          <div className="flex items-center space-x-1.5 text-xs text-gray-500 mb-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-semibold">Avg. Pool APR</span>
          </div>
          <p className="text-xl font-extrabold text-emerald-600">28.37%</p>
          <span className="text-[10px] text-gray-500 font-medium mt-0.5">Auto-compounded</span>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex space-x-1 p-1 bg-white/40 rounded-2xl border border-white/60 mb-4">
        <button
          onClick={() => setActiveTab('pools')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-xl capitalize transition-all ${
            activeTab === 'pools' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
          }`}
        >
          All Pools
        </button>
        <button
          onClick={() => setActiveTab('my-positions')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-xl capitalize transition-all ${
            activeTab === 'my-positions' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
          }`}
        >
          My Positions (2)
        </button>
      </div>

      {/* Pool Cards Feed */}
      <section className="space-y-3">
        {pools
          .filter(p => activeTab === 'pools' || (activeTab === 'my-positions' && p.myDeposit !== '$0.00'))
          .map((pool) => (
            <div
              key={pool.id}
              className="glass-card-solid rounded-[28px] p-4 border border-white/80 shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center border border-white">
                      {pool.icons[0]}
                    </div>
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center border border-white">
                      {pool.icons[1]}
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 text-sm">{pool.pair}</span>
                </div>

                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-200">
                  {pool.badge}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-white/40 p-2.5 rounded-2xl border border-white/70 mb-3 text-center">
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">APR</p>
                  <p className="text-sm font-extrabold text-emerald-600">{pool.apr}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">TVL</p>
                  <p className="text-sm font-bold text-gray-900">{pool.tvl}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">24h Vol</p>
                  <p className="text-sm font-bold text-gray-900">{pool.volume}</p>
                </div>
              </div>

              {pool.myDeposit !== '$0.00' && (
                <div className="flex justify-between items-center text-xs mb-3 px-1">
                  <span className="text-gray-600 font-medium">Your Liquidity Stake</span>
                  <span className="font-bold text-gray-900">{pool.myDeposit}</span>
                </div>
              )}

              <div className="flex space-x-2">
                <button
                  onClick={onOpenSend}
                  className="flex-1 py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-bold shadow-md hover:bg-black transition-colors"
                >
                  Deposit Liquidity
                </button>
                {pool.myDeposit !== '$0.00' && (
                  <button
                    onClick={onOpenSend}
                    className="py-2.5 px-4 rounded-2xl bg-white/60 text-gray-900 text-xs font-bold border border-white/80 hover:bg-white"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
      </section>
    </main>
  );
};
export default LiquidityScreen;
