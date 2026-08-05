import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Repeat, Sparkles } from 'lucide-react';

export const RealTimeNotificationToast = ({ notification, onClose }) => {
  if (!notification) return null;

  return (
    <div className="fixed top-14 inset-x-4 z-50 flex justify-center pointer-events-none">
      <div className="glass-modal rounded-3xl p-3 px-4 shadow-2xl border border-white/90 flex items-center space-x-3 pointer-events-auto max-w-sm animate-in slide-in-from-top duration-300">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md flex-shrink-0 ${
          notification.type === 'received' ? 'bg-emerald-600' :
          notification.type === 'sent' ? 'bg-gray-900' : 'bg-indigo-600'
        }`}>
          {notification.type === 'received' ? <ArrowDownLeft className="w-5 h-5" /> :
           notification.type === 'sent' ? <ArrowUpRight className="w-5 h-5" /> :
           <Repeat className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-md">Real-Time Update</span>
            <span className="text-[10px] text-gray-400">Just now</span>
          </div>
          <p className="text-xs font-bold text-gray-900 truncate">{notification.title}</p>
          <p className="text-[11px] text-gray-600 truncate">{notification.amount}</p>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 text-xs font-bold p-1"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
export default RealTimeNotificationToast;
