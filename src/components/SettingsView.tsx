import React, { useState } from 'react';
import { AVATAR_URL } from '../data';

interface SettingsViewProps {
  monthlyBudget: number;
  onUpdateBudget: (newBudget: number) => void;
  onResetData: () => void;
  onOpenHelp: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  monthlyBudget,
  onUpdateBudget,
  onResetData,
  onOpenHelp,
}) => {
  const [budgetInput, setBudgetInput] = useState<string>(monthlyBudget.toString());
  const [isSaved, setIsSaved] = useState(false);
  const [largeFont, setLargeFont] = useState(true);
  const [highContrast, setHighContrast] = useState(true);

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(budgetInput);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateBudget(parsed);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-8 md:py-12 pb-32 md:pb-12">
      <div className="mb-8">
        <h1 className="text-[36px] md:text-[48px] font-bold text-[#00342b] mb-2 leading-tight">
          Settings & Account
        </h1>
        <p className="text-[20px] text-[#3f4945]">
          Manage your account view, budget limits, and accessibility options.
        </p>
      </div>

      <div className="space-y-8">
        {/* Profile Info Card */}
        <div className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-8 flex items-center gap-6 shadow-sm">
          <div className="w-20 h-20 rounded-full border-2 border-[#00342b] overflow-hidden shrink-0 bg-[#e8e8ea]">
            <img src={AVATAR_URL} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-[24px] font-bold text-[#1a1c1e]">Your Account</h2>
            <p className="text-[18px] text-[#5c5f5f]">Secure Senior Financial View</p>
            <p className="text-[16px] text-[#00342b] font-semibold mt-1">Status: Active & Protected</p>
          </div>
        </div>

        {/* Budget Setting */}
        <div className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-8 shadow-sm">
          <h2 className="text-[24px] font-bold text-[#00342b] mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[28px]">payments</span>
            Monthly Safe Spend Limit
          </h2>
          <p className="text-[18px] text-[#5c5f5f] mb-6">
            Set your target monthly budget limit. This controls your Safe to Spend balance indicator on the Dashboard.
          </p>

          <form onSubmit={handleBudgetSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[24px] font-bold text-[#1a1c1e]">$</span>
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="w-full h-14 pl-10 pr-4 text-[22px] font-bold rounded-lg border-2 border-[#292f2f] focus:border-[#00342b] outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-14 px-8 bg-[#00342b] text-white font-semibold text-[20px] rounded-lg hover:bg-[#004d40] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">save</span>
              <span>Update Budget</span>
            </button>
          </form>

          {isSaved && (
            <p className="mt-3 text-[#00342b] font-bold text-[18px] flex items-center gap-2">
              <span className="material-symbols-outlined">check_circle</span>
              Budget saved successfully!
            </p>
          )}
        </div>

        {/* Accessibility & View Preferences */}
        <div className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-8 shadow-sm">
          <h2 className="text-[24px] font-bold text-[#00342b] mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[28px]">visibility</span>
            Display & Accessibility
          </h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between py-3 border-b border-[#eeeef0]">
              <div>
                <p className="text-[20px] font-semibold text-[#1a1c1e]">Large Text & High Legibility</p>
                <p className="text-[16px] text-[#5c5f5f]">Enhanced font sizing for clear reading</p>
              </div>
              <input
                type="checkbox"
                checked={largeFont}
                onChange={(e) => setLargeFont(e.target.checked)}
                className="w-7 h-7 accent-[#00342b] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-[20px] font-semibold text-[#1a1c1e]">High-Contrast Borders</p>
                <p className="text-[16px] text-[#5c5f5f]">Thick outlines to distinguish interface sections</p>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-7 h-7 accent-[#00342b] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Help & Support / Reset */}
        <div className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-[24px] font-bold text-[#1a1c1e]">Support & Assistance</h2>
            <p className="text-[18px] text-[#5c5f5f]">
              Need help using Safe Finance? Our advisor support is always available.
            </p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={onOpenHelp}
              className="flex-1 sm:flex-none h-14 px-6 bg-[#00342b] text-white font-semibold text-[18px] rounded-lg hover:bg-[#004d40] cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">help</span>
              <span>Need Help?</span>
            </button>
            <button
              onClick={onResetData}
              className="flex-1 sm:flex-none h-14 px-6 bg-[#eeeef0] text-[#ba1a1a] border-2 border-[#ba1a1a] font-semibold text-[18px] rounded-lg hover:bg-[#ffdad6] cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">restart_alt</span>
              <span>Reset Demo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
