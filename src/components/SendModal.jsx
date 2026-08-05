import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import BiometricModal from './BiometricModal';
import { useWallet } from '../context/WalletContext';

export const SendModal = ({ isOpen, onClose }) => {
  const { activeNetwork, activeBalance, sendMultichainTx } = useWallet();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [chain, setChain] = useState(activeNetwork);
  const [showBiometric, setShowBiometric] = useState(false);
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  if (!isOpen) return null;

  const nativeTokenSymbol = chain === 'solana' ? 'SOL' : chain === 'polygon' ? 'MATIC' : 'ETH';

  const handleSendClick = (e) => {
    e.preventDefault();
    if (!recipient) {
      setError('Please enter a valid recipient address');
      return;
    }
    if (chain === 'solana' && recipient.startsWith('0x')) {
      setError('Solana addresses cannot start with 0x. Use a Base58 address.');
      return;
    }
    if (chain !== 'solana' && !recipient.startsWith('0x')) {
      setError('EVM addresses must start with 0x.');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    setError('');
    setShowBiometric(true);
  };

  const handleAuthenticated = async () => {
    setShowBiometric(false);
    setIsSending(true);
    try {
      await sendMultichainTx({
        chain,
        recipient,
        amount
      });
      setAmount('');
      setRecipient('');
      onClose();
    } catch (err) {
      setError(err.message || 'Transaction signing failed');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
        <div className="w-full max-w-sm glass-modal rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-white/80 animate-in slide-in-from-bottom duration-300">
          
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-gray-900">Send Multichain Assets</h2>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-700 font-bold hover:bg-gray-300">✕</button>
          </div>

          <form onSubmit={handleSendClick} className="space-y-3.5">
            {/* Target Chain Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Target Blockchain</label>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-white/40 rounded-2xl border border-white/60">
                {['ethereum', 'polygon', 'arbitrum', 'solana'].map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => setChain(net)}
                    className={`py-1.5 text-[11px] font-bold rounded-xl uppercase transition-all ${
                      chain === net ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
                    }`}
                  >
                    {net.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient Field */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Recipient Address ({chain === 'solana' ? 'Base58' : '0x...'})
              </label>
              <input
                type="text"
                placeholder={chain === 'solana' ? 'Solana address...' : '0x... address'}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white/70 border border-white/80 text-xs font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-black placeholder:text-gray-400 shadow-inner"
              />
            </div>

            {/* Amount Field */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-gray-700">Amount</label>
                <span className="text-[11px] text-gray-500 font-semibold">Available: {activeBalance} {nativeTokenSymbol}</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="number"
                  step="any"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-4 pr-16 py-2.5 rounded-2xl bg-white/70 border border-white/80 text-base font-extrabold text-gray-900 focus:outline-none focus:ring-2 focus:ring-black shadow-inner"
                />
                <span className="absolute right-3 text-xs font-bold text-gray-900">{nativeTokenSymbol}</span>
              </div>
            </div>

            {/* Network Fee Estimate */}
            <div className="glass-card rounded-2xl p-2.5 flex justify-between items-center text-xs border border-white/60">
              <span className="text-gray-600 font-medium flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Est. Gas Fee</span>
              </span>
              <span className="font-semibold text-gray-900">
                {chain === 'solana' ? '0.000005 SOL ($0.001)' : '0.00012 ETH ($0.15)'}
              </span>
            </div>

            {error && <p className="text-xs font-bold text-rose-600 text-center">{error}</p>}

            {/* Security Badge */}
            <div className="flex items-center justify-center space-x-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50/80 border border-emerald-200 py-1.5 px-3 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Gated by Hardware Biometric Signer</span>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full py-3.5 rounded-2xl bg-gray-900 hover:bg-black text-white font-bold text-xs shadow-xl flex items-center justify-center space-x-2 transition-transform active:scale-95"
            >
              <span>{isSending ? 'Broadcasting...' : 'Sign & Broadcast Transaction'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <BiometricModal
        isOpen={showBiometric}
        onClose={() => setShowBiometric(false)}
        onAuthenticate={handleAuthenticated}
        amount={amount}
        recipient={recipient}
        token={nativeTokenSymbol}
      />
    </>
  );
};
export default SendModal;
