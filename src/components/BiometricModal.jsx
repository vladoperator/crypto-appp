import React, { useState, useEffect } from 'react';
import { ShieldCheck, Scan, CheckCircle2, AlertCircle, KeyRound, Lock, Fingerprint } from 'lucide-react';
import confetti from 'canvas-confetti';

export const BiometricModal = ({ isOpen, onClose, onAuthenticate, amount, recipient, token = "TEA" }) => {
  const [authState, setAuthState] = useState('authenticating'); // 'authenticating', 'success', 'error', 'passcode'
  const [pin, setPin] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAuthState('authenticating');
      setPin('');
      
      // Auto trigger biometric scan simulation
      const timer = setTimeout(() => {
        setAuthState('success');
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 }
        });
        setTimeout(() => {
          onAuthenticate();
        }, 1200);
      }, 2200);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pin.length === 4) {
      setAuthState('success');
      setTimeout(() => {
        onAuthenticate();
      }, 1000);
    } else {
      setAuthState('error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all">
      <div className="w-full max-w-xs glass-modal rounded-[36px] p-6 text-center shadow-2xl border border-white/80 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Security Header */}
        <div className="flex items-center justify-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-4">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Biometric Protection</span>
        </div>

        {authState === 'authenticating' && (
          <div className="flex flex-col items-center py-4">
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500/20 to-cyan-400/20 border-2 border-indigo-400/50 flex items-center justify-center animate-pulse-ring mb-4">
              <Scan className="w-10 h-10 text-gray-900 animate-pulse" />
              <div className="absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-scan-line" />
            </div>
            <h3 className="text-base font-bold text-gray-900">Confirm Transfer</h3>
            <p className="text-xs text-gray-600 font-medium mt-1">
              Authorizing <span className="font-semibold text-gray-900">{amount} {token}</span> to <span className="font-mono text-gray-800">{recipient}</span>
            </p>
            <p className="text-[11px] text-gray-500 mt-4 animate-pulse">Scanning Face ID / Touch ID...</p>

            <button 
              onClick={() => setAuthState('passcode')}
              className="mt-5 text-xs font-semibold text-gray-700 hover:text-black flex items-center space-x-1 underline underline-offset-2"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Use Passcode Instead</span>
            </button>
          </div>
        )}

        {authState === 'success' && (
          <div className="flex flex-col items-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900">Authenticated</h3>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Signing transaction with Secure Enclave</p>
          </div>
        )}

        {authState === 'passcode' && (
          <form onSubmit={handlePinSubmit} className="flex flex-col items-center py-2">
            <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center mb-3">
              <Lock className="w-6 h-6 text-gray-800" />
            </div>
            <h3 className="text-sm font-bold text-gray-900">Enter Security PIN</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4">Enter 4-digit master passcode</p>
            
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              autoFocus
              className="w-32 text-center text-2xl font-mono tracking-widest py-2 px-3 rounded-2xl bg-white/60 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black mb-4"
            />

            <div className="flex space-x-2 w-full">
              <button
                type="button"
                onClick={() => setAuthState('authenticating')}
                className="flex-1 py-2 rounded-xl bg-gray-200/80 text-xs font-semibold text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl bg-gray-900 text-xs font-semibold text-white shadow-md"
              >
                Confirm
              </button>
            </div>
          </form>
        )}

        {authState === 'error' && (
          <div className="flex flex-col items-center py-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center mb-3">
              <AlertCircle className="w-10 h-10 text-rose-600" />
            </div>
            <h3 className="text-base font-bold text-gray-900">Authentication Failed</h3>
            <p className="text-xs text-rose-600 mt-1 mb-4">Biometric verification mismatch</p>
            <button
              onClick={() => setAuthState('authenticating')}
              className="w-full py-2.5 rounded-2xl bg-gray-900 text-xs font-semibold text-white shadow-md"
            >
              Try Again
            </button>
          </div>
        )}

        <button 
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 p-1"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
export default BiometricModal;
