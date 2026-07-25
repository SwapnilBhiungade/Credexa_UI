import React from 'react';
import { KeyRound } from 'lucide-react';

const PinCreationModal = ({ onRedirect }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="max-w-md w-full mx-4 p-8 bg-white border border-[#dedee5] rounded-[12px] text-center shadow-xl whisper-shadow">
        <div className="p-4 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-full w-fit mx-auto mb-5">
          <KeyRound className="w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-[#101114] tracking-tight mb-2 font-display">Create Transaction PIN</h3>
        <p className="text-[#686b82] text-sm mb-6 leading-relaxed">
          You haven't created a transaction PIN yet. Please create a PIN to secure your deposits, withdrawals, and fund transfers.
        </p>
        <button
          onClick={onRedirect}
          className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20"
        >
          Create PIN Now
        </button>
      </div>
    </div>
  );
};

export default PinCreationModal;
