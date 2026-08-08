import React from 'react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white border-2 border-[#00342b] rounded-xl max-w-lg w-full p-6 md:p-8 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#5c5f5f] hover:text-[#1a1c1e] p-2 rounded-full cursor-pointer"
        >
          <span className="material-symbols-outlined text-[32px]">close</span>
        </button>

        <div className="flex items-center gap-3 text-[#00342b]">
          <span className="material-symbols-outlined text-[40px]">support_agent</span>
          <h2 className="text-[28px] font-bold">Safe Finance Help</h2>
        </div>

        <p className="text-[18px] text-[#3f4945] leading-relaxed">
          Welcome to Safe Finance. We designed this application specifically for maximum legibility, clarity, and ease of use.
        </p>

        <div className="space-y-4 border-t-2 border-[#eeeef0] pt-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[#00342b] text-[28px] mt-1">dashboard</span>
            <div>
              <p className="font-bold text-[18px] text-[#1a1c1e]">Dashboard</p>
              <p className="text-[16px] text-[#5c5f5f]">View your overall balance, monthly safe spend, and recent activity at a glance.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[#00342b] text-[28px] mt-1">add_circle</span>
            <div>
              <p className="font-bold text-[18px] text-[#1a1c1e]">Add Transaction</p>
              <p className="text-[16px] text-[#5c5f5f]">Log new income or expenses simply by choosing a category and typing the dollar amount.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[#00342b] text-[28px] mt-1">phone_in_talk</span>
            <div>
              <p className="font-bold text-[18px] text-[#1a1c1e]">Advisor Hotline</p>
              <p className="text-[16px] text-[#5c5f5f]">Call 1-800-SAFE-FIN (Mon-Fri, 9am - 5pm) for friendly live human assistance.</p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full h-14 bg-[#00342b] text-white font-bold text-[20px] rounded-lg hover:bg-[#004d40] transition-colors cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
