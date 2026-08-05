import React, { useState, useEffect } from 'react';
import { ArrowDownLeft, ArrowUpRight, Repeat, Clock, CheckCircle2, ExternalLink, Globe } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import txEngine from '../services/txEngine';

export const TransactionHistoryModal = ({ isOpen, onClose }) => {
  const { addresses, transactions } = useWallet();
  const [filter, setFilter] = useState('all');
  const [selectedTx, setSelectedTx] = useState(null);
  const [realHistory, setRealHistory] = useState([]);

  useEffect(() => {
    if (isOpen) {
      async function loadChainHistory() {
        try {
          const liveTxs = await txEngine.fetchChainHistory(addresses.ethereum, addresses.solana);
          setRealHistory(liveTxs);
        } catch (e) {
          console.warn('History fetch error:', e);
        }
      }
      loadChainHistory();
    }
  }, [isOpen, addresses]);

  if (!isOpen) return null;

  const combinedTxs = [...transactions, ...realHistory];

  const filteredTx = combinedTxs.filter(tx => {
    if (filter === 'received') return tx.type === 'received';
    if (filter === 'sent') return tx.type === 'sent';
    if (filter === 'swap') return tx.type === 'swap';
    return true;
  });

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md glass-modal rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-white/80 animate-in slide-in-from-bottom duration-300 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-md">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 leading-tight">Multichain History</h2>
              <p className="text-[11px] text-emerald-700 font-semibold flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                <span>EVM & Solana Indexers Active</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-700 font-bold hover:bg-gray-300">✕</button>
        </div>

        {/* Filter Pills */}
        <div className="flex space-x-1.5 p-1 bg-white/40 rounded-2xl border border-white/60 mb-4">
          {['all', 'received', 'sent', 'swap'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`flex-1 py-1.5 text-xs font-bold rounded-xl capitalize transition-all ${
                filter === type ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Transaction List */}
        <div className="flex-1 overflow-y-auto hide-scrollbar space-y-2.5 pr-1">
          {filteredTx.length === 0 ? (
            <div className="text-center py-10 text-gray-500 text-xs font-semibold">
              No transactions recorded on EVM or Solana indexers yet.
            </div>
          ) : (
            filteredTx.map((tx) => (
              <div
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="glass-card rounded-2xl p-3 flex items-center justify-between hover:bg-white/60 transition-colors cursor-pointer border border-white/70 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm ${
                    tx.type === 'received' ? 'bg-emerald-600' :
                    tx.type === 'sent' ? 'bg-gray-900' : 'bg-indigo-600'
                  }`}>
                    {tx.type === 'received' ? <ArrowDownLeft className="w-4 h-4" /> :
                     tx.type === 'sent' ? <ArrowUpRight className="w-4 h-4" /> :
                     <Repeat className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <p className="text-xs font-bold text-gray-900">{tx.title}</p>
                      <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                        tx.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-mono">
                      {tx.recipient ? `To: ${tx.recipient}` : tx.time}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-xs font-bold ${
                    tx.type === 'received' ? 'text-emerald-600' : 'text-gray-900'
                  }`}>
                    {tx.amount}
                  </p>
                  <p className="text-[9px] text-gray-400 font-mono">{tx.time}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Transaction Inspector */}
        {selectedTx && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <div className="w-full max-w-xs glass-modal rounded-[32px] p-5 border border-white/90 text-left shadow-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">On-Chain Inspector</span>
                <button onClick={() => setSelectedTx(null)} className="text-gray-500 text-xs font-bold">✕</button>
              </div>

              <div className="text-center mb-3">
                <h3 className="text-base font-bold text-gray-900">{selectedTx.amount}</h3>
                <p className="text-xs text-gray-600 font-semibold">{selectedTx.title}</p>
              </div>

              <div className="space-y-2 text-xs bg-white/50 p-3 rounded-2xl border border-white/70 mb-4 font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-sans">Status</span>
                  <span className="font-bold text-emerald-600 font-sans">{selectedTx.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-sans">Tx Hash</span>
                  <span className="text-indigo-600 font-bold truncate max-w-[120px]">{selectedTx.hash}</span>
                </div>
              </div>

              {selectedTx.explorerUrl && (
                <a
                  href={selectedTx.explorerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-md flex items-center justify-center space-x-1.5 mb-2 hover:bg-indigo-700"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View on Explorer</span>
                </a>
              )}

              <button
                onClick={() => setSelectedTx(null)}
                className="w-full py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-bold shadow-md"
              >
                Close Inspector
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default TransactionHistoryModal;
