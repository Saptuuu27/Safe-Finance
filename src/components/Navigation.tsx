import React from 'react';
import { NavTab } from '../types';
import { AVATAR_URL } from '../data';

interface NavigationProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenHelpModal: () => void;
}

export const Sidebar: React.FC<NavigationProps> = ({ currentTab, onSelectTab, onOpenHelpModal }) => {
  return (
    <nav className="hidden lg:flex flex-col py-8 bg-[#f9f9fc] border-r-2 border-[#292f2f] h-full w-80 fixed left-0 top-0 z-40 select-none">
      {/* App Header & Account info */}
      <div className="px-6 mb-8 flex flex-col items-start">
        <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => onSelectTab('dashboard')}>
          <span className="material-symbols-outlined text-[#00342b] text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            account_balance_wallet
          </span>
          <span className="font-bold text-[32px] leading-[40px] text-[#00342b] tracking-tight">Safe Finance</span>
        </div>

        <div className="flex items-center gap-4 bg-[#eeeef0] p-3 rounded-xl w-full border border-[#bfc9c4]">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#00342b] bg-[#e8e8ea] shrink-0">
            <img
              src={AVATAR_URL}
              alt="Your Account Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback avatar icon if image loading fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div>
            <h2 className="font-semibold text-[20px] leading-[24px] text-[#1a1c1e]">Your Account</h2>
            <p className="text-[16px] leading-[22px] text-[#5c5f5f]">Secure Financial View</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => onSelectTab('dashboard')}
              className={`w-full flex items-center gap-4 rounded-lg px-5 py-4 font-semibold text-[20px] leading-[24px] transition-all cursor-pointer ${
                currentTab === 'dashboard'
                  ? 'bg-[#00342b] text-white shadow-md'
                  : 'text-[#3f4945] hover:bg-[#dee0e0] active:scale-[0.98]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[28px]"
                style={currentTab === 'dashboard' ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                dashboard
              </span>
              <span>Dashboard</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => onSelectTab('add')}
              className={`w-full flex items-center gap-4 rounded-lg px-5 py-4 font-semibold text-[20px] leading-[24px] transition-all cursor-pointer ${
                currentTab === 'add'
                  ? 'bg-[#00342b] text-white shadow-md'
                  : 'text-[#3f4945] hover:bg-[#dee0e0] active:scale-[0.98]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[28px]"
                style={currentTab === 'add' ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                add_box
              </span>
              <span>New Transaction</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => onSelectTab('history')}
              className={`w-full flex items-center gap-4 rounded-lg px-5 py-4 font-semibold text-[20px] leading-[24px] transition-all cursor-pointer ${
                currentTab === 'history'
                  ? 'bg-[#00342b] text-white shadow-md'
                  : 'text-[#3f4945] hover:bg-[#dee0e0] active:scale-[0.98]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[28px]"
                style={currentTab === 'history' ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                list_alt
              </span>
              <span>History</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => onSelectTab('settings')}
              className={`w-full flex items-center gap-4 rounded-lg px-5 py-4 font-semibold text-[20px] leading-[24px] transition-all cursor-pointer ${
                currentTab === 'settings'
                  ? 'bg-[#00342b] text-white shadow-md'
                  : 'text-[#3f4945] hover:bg-[#dee0e0] active:scale-[0.98]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[28px]"
                style={currentTab === 'settings' ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                person_outline
              </span>
              <span>Settings</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Bottom Help Action */}
      <div className="px-6 mt-auto">
        <button
          onClick={onOpenHelpModal}
          className="w-full bg-[#e8e8ea] text-[#1a1c1e] border-2 border-[#292f2f] flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-[20px] leading-[24px] hover:bg-[#dee0e0] transition-colors active:scale-95 min-h-[56px] cursor-pointer"
        >
          <span className="material-symbols-outlined text-[28px]">help</span>
          <span>Need Help?</span>
        </button>
      </div>
    </nav>
  );
};

export const MobileHeader: React.FC<{ onOpenMobileMenu?: () => void }> = ({ onOpenMobileMenu }) => {
  return (
    <header className="w-full top-0 sticky flex items-center justify-between px-6 h-20 bg-[#f9f9fc] border-b-2 border-[#292f2f] lg:hidden z-30">
      <div className="flex items-center gap-3 text-[#00342b]">
        <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          account_balance_wallet
        </span>
        <h1 className="text-[28px] leading-[36px] font-bold text-[#00342b]">Safe Finance</h1>
      </div>
      <button
        onClick={onOpenMobileMenu}
        aria-label="Menu"
        className="text-[#3f4945] active:scale-95 duration-100 p-2 hover:bg-[#e8e8ea] transition-colors rounded-lg min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer"
      >
        <span className="material-symbols-outlined text-[32px]">menu</span>
      </button>
    </header>
  );
};

export const BottomNav: React.FC<NavigationProps> = ({ currentTab, onSelectTab }) => {
  return (
    <nav className="lg:hidden fixed bottom-0 w-full z-50 h-24 bg-[#f9f9fc] border-t-2 border-[#292f2f]">
      <div className="flex justify-around items-center w-full max-w-7xl mx-auto h-full px-2">
        <button
          onClick={() => onSelectTab('dashboard')}
          className={`flex flex-col items-center justify-center rounded-xl touch-manipulation cursor-pointer transition-all ${
            currentTab === 'dashboard'
              ? 'bg-[#00342b] text-white px-5 py-2 shadow-sm'
              : 'text-[#5c5f5f] p-2 hover:bg-[#e2e2e5]'
          }`}
        >
          <span
            className="material-symbols-outlined text-[30px]"
            style={currentTab === 'dashboard' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            home
          </span>
          <span className="font-bold text-[15px] leading-[20px] mt-1">Home</span>
        </button>

        <button
          onClick={() => onSelectTab('add')}
          className={`flex flex-col items-center justify-center rounded-xl touch-manipulation cursor-pointer transition-all ${
            currentTab === 'add'
              ? 'bg-[#00342b] text-white px-5 py-2 shadow-sm'
              : 'text-[#5c5f5f] p-2 hover:bg-[#e2e2e5]'
          }`}
        >
          <span
            className="material-symbols-outlined text-[30px]"
            style={currentTab === 'add' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            add_circle
          </span>
          <span className="font-bold text-[15px] leading-[20px] mt-1">Add</span>
        </button>

        <button
          onClick={() => onSelectTab('history')}
          className={`flex flex-col items-center justify-center rounded-xl touch-manipulation cursor-pointer transition-all ${
            currentTab === 'history'
              ? 'bg-[#00342b] text-white px-5 py-2 shadow-sm'
              : 'text-[#5c5f5f] p-2 hover:bg-[#e2e2e5]'
          }`}
        >
          <span
            className="material-symbols-outlined text-[30px]"
            style={currentTab === 'history' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            history
          </span>
          <span className="font-bold text-[15px] leading-[20px] mt-1">History</span>
        </button>

        <button
          onClick={() => onSelectTab('settings')}
          className={`flex flex-col items-center justify-center rounded-xl touch-manipulation cursor-pointer transition-all ${
            currentTab === 'settings'
              ? 'bg-[#00342b] text-white px-5 py-2 shadow-sm'
              : 'text-[#5c5f5f] p-2 hover:bg-[#e2e2e5]'
          }`}
        >
          <span
            className="material-symbols-outlined text-[30px]"
            style={currentTab === 'settings' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            settings
          </span>
          <span className="font-bold text-[15px] leading-[20px] mt-1">Settings</span>
        </button>
      </div>
    </nav>
  );
};
