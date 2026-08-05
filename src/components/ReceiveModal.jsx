import React, { useState } from 'react';
import { Copy, Check, Share2, Globe } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export const ReceiveModal = ({ isOpen, onClose }) => {
  const { activeNetwork, addresses } = useWallet();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentAddress = addresses[activeNetwork] || addresses.ethereum || '0x000...';

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-sm glass-modal rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-white/80 animate-in slide-in-from-bottom duration-300 text-center">
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-indigo-600" />
            <h2 className="text-base font-bold text-gray-900 capitalize">Receive on {activeNetwork}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-700 font-bold hover:bg-gray-300">✕</button>
        </div>

        {/* QR Code Container */}
        <div className="glass-card-solid rounded-3xl p-5 mb-4 flex flex-col items-center justify-center w-full border border-white/80">
          <div className="w-40 h-40 bg-white rounded-2xl p-3 shadow-md flex items-center justify-center border border-gray-100">
            {/* SVG QR Code Simulation */}
            <svg className="w-full h-full text-gray-900" viewBox="0 0 100 100" fill="currentColor">
              <rect x="0" y="0" width="30" height="30" rx="4" />
              <rect x="5" y="5" width="20" height="20" fill="white" rx="2" />
              <rect x="10" y="10" width="10" height="10" fill="black" rx="1" />

              <rect x="70" y="0" width="30" height="30" rx="4" />
              <rect x="75" y="5" width="20" height="20" fill="white" rx="2" />
              <rect x="80" y="10" width="10" height="10" fill="black" rx="1" />

              <rect x="0" y="70" width="30" height="30" rx="4" />
              <rect x="5" y="75" width="20" height="20" fill="white" rx="2" />
              <rect x="10" y="80" width="10" height="10" fill="black" rx="1" />

              <rect x="35" y="5" width="10" height="10" />
              <rect x="50" y="15" width="15" height="10" />
              <rect x="35" y="35" width="30" height="30" rx="3" />
              <rect x="70" y="35" width="10" height="15" />
              <rect x="70" y="55" width="25" height="10" />
              <rect x="35" y="70" width="15" height="25" />
              <rect x="55" y="75" width="20" height="10" />
            </svg>
          </div>
          <p className="text-[11px] text-gray-600 font-semibold mt-3">Scan to deposit native tokens on {activeNetwork.toUpperCase()}</p>
        </div>

        {/* Address Copy Bar */}
        <div className="glass-card rounded-2xl p-2.5 flex items-center justify-between space-x-2 mb-4 border border-white/70">
          <span className="text-[11px] font-mono text-gray-800 truncate pl-2">{currentAddress}</span>
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-gray-900 text-white text-[11px] font-bold flex items-center space-x-1 hover:bg-black shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
export default ReceiveModal;
