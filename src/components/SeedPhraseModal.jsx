import React, { useState } from 'react';
import { KeyRound, ShieldCheck, Copy, Check, RefreshCw, Download, AlertTriangle } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import BiometricModal from './BiometricModal';
import walletEngine from '../services/walletEngine';

export const SeedPhraseModal = ({ isOpen, onClose }) => {
  const { mnemonic, restoreWallet } = useWallet();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showBiometric, setShowBiometric] = useState(false);
  const [mode, setMode] = useState('view'); // 'view', 'restore'
  const [importWords, setImportWords] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleUnlockRequest = () => {
    setShowBiometric(true);
  };

  const handleAuthenticated = () => {
    setShowBiometric(false);
    setIsUnlocked(true);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(mnemonic);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRestoreSubmit = async (e) => {
    e.preventDefault();
    try {
      await restoreWallet(importWords);
      setError('');
      setIsUnlocked(true);
      setMode('view');
    } catch (err) {
      setError(err.message || 'Invalid 12-word seed phrase');
    }
  };

  const words = mnemonic ? mnemonic.split(' ') : [];

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <div className="w-full max-w-sm glass-modal rounded-[36px] p-6 shadow-2xl border border-white/90 animate-in zoom-in-95 duration-200 text-center">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                <KeyRound className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-gray-900">BIP-39 Recovery Vault</h2>
            </div>
            <button onClick={onClose} className="text-gray-500 font-bold hover:text-black">✕</button>
          </div>

          {/* Locked State */}
          {!isUnlocked ? (
            <div className="py-6 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center mb-4 text-indigo-600 shadow-inner">
                <ShieldCheck className="w-9 h-9" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Seed Phrase Encrypted</h3>
              <p className="text-xs text-gray-600 mt-1 mb-6 px-4">
                Biometric authorization required to reveal 12-word secret recovery phrase.
              </p>
              <button
                onClick={handleUnlockRequest}
                className="w-full py-3 rounded-2xl bg-gray-900 text-white font-bold text-xs shadow-xl flex items-center justify-center space-x-2 hover:bg-black active:scale-95 transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Authenticate to View</span>
              </button>
            </div>
          ) : (
            <div>
              {/* Tabs */}
              <div className="flex space-x-1 p-1 bg-white/40 rounded-2xl border border-white/60 mb-4">
                <button
                  onClick={() => setMode('view')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                    mode === 'view' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  View Phrase
                </button>
                <button
                  onClick={() => setMode('restore')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                    mode === 'restore' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Import Seed
                </button>
              </div>

              {mode === 'view' ? (
                <div>
                  <div className="grid grid-cols-3 gap-2 bg-white/50 p-3 rounded-2xl border border-white/80 mb-4 text-left">
                    {words.map((w, idx) => (
                      <div key={idx} className="bg-white/80 px-2 py-1.5 rounded-xl border border-gray-100 flex space-x-1 items-center">
                        <span className="text-[10px] font-mono text-gray-400 w-4">{idx + 1}.</span>
                        <span className="text-xs font-mono font-bold text-gray-900 truncate">{w}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={handleCopy}
                      className="flex-1 py-2.5 rounded-2xl bg-gray-900 text-white text-xs font-bold shadow-md flex items-center justify-center space-x-1.5 hover:bg-black"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Mnemonic</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRestoreSubmit} className="space-y-3 text-left">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Enter 12-word Mnemonic Phrase
                    </label>
                    <textarea
                      rows={3}
                      value={importWords}
                      onChange={(e) => setImportWords(e.target.value)}
                      placeholder="word1 word2 word3..."
                      className="w-full p-3 rounded-2xl bg-white/70 border border-white/80 text-xs font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>

                  {error && <p className="text-xs font-bold text-rose-600 text-center">{error}</p>}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-gray-900 text-white font-bold text-xs shadow-md"
                  >
                    Restore Multichain Wallet
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      <BiometricModal
        isOpen={showBiometric}
        onClose={() => setShowBiometric(false)}
        onAuthenticate={handleAuthenticated}
        amount="Recovery Keys"
        recipient="BIP-39 Vault"
        token="Access"
      />
    </>
  );
};
export default SeedPhraseModal;
