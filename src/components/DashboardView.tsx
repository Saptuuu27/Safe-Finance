import React from 'react';
import { Transaction, NavTab } from '../types';

interface DashboardViewProps {
  transactions: Transaction[];
  totalBalance: number;
  monthlySpent: number;
  monthlyBudget: number;
  onNavigate: (tab: NavTab) => void;
  onAddFunds: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  transactions,
  totalBalance,
  monthlySpent,
  monthlyBudget,
  onNavigate,
  onAddFunds,
}) => {
  const safeToSpend = Math.max(0, monthlyBudget - monthlySpent);
  const budgetPercentage = Math.min(100, Math.round((monthlySpent / monthlyBudget) * 100));

  // Get recent 5 transactions
  const recentActivity = transactions.slice(0, 5);

  return (
    <div className="w-full max-w-[1100px] mx-auto p-6 md:p-12">
      {/* Header Welcome banner */}
      <div className="mb-8">
        <h1 className="text-[36px] md:text-[48px] font-bold text-[#1a1c1e] leading-tight mb-2">
          Welcome back.
        </h1>
        <p className="text-[20px] leading-[32px] text-[#5c5f5f]">
          Here is a clear summary of your current finances.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Summary Cards (Bento layout matching HTML 4) */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          {/* Main Total Balance Green Card */}
          <section className="bg-[#00342b] text-white rounded-xl p-8 md:p-10 relative overflow-hidden shadow-sm flex flex-col justify-between min-h-[280px]">
            <div className="relative z-10">
              <h2 className="font-bold text-[16px] leading-[24px] tracking-wider text-[#afefdd] uppercase mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">account_balance</span>
                Total Balance
              </h2>
              <div className="text-[42px] md:text-[48px] font-bold mt-2 flex items-baseline gap-1">
                <span>${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                <span className="text-[20px] font-normal text-[#afefdd]">.00</span>
              </div>
              <p className="text-[18px] leading-[28px] text-[#94d3c1] mt-2">
                Available across all accounts
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <button
                onClick={onAddFunds}
                className="bg-white text-[#00342b] font-semibold text-[20px] leading-[24px] px-6 py-3 rounded-lg hover:bg-[#f9f9fc] transition-colors active:scale-95 min-h-[56px] flex items-center justify-center gap-2 w-full md:w-auto cursor-pointer border-2 border-transparent"
              >
                <span className="material-symbols-outlined text-[28px]">add</span>
                <span>Add Funds</span>
              </button>
            </div>
          </section>

          {/* Monthly Spend & Safe to Spend Card */}
          <section className="bg-white border-2 border-[#292f2f] rounded-xl p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <h2 className="font-bold text-[16px] leading-[24px] text-[#1a1c1e] uppercase tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-[#5c5f5f] text-[20px]">credit_card</span>
                Monthly Spend
              </h2>
              <span className="bg-[#e8e8ea] text-[#3f4945] font-bold text-[15px] px-3 py-1 rounded-full">
                October
              </span>
            </div>

            <div className="mb-4">
              <div className="text-[32px] font-bold text-[#1a1c1e]">
                ${monthlySpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full">
              <div className="flex justify-between text-[18px] text-[#5c5f5f] mb-2 font-medium">
                <span>Spent</span>
                <span>Budget: ${monthlyBudget.toLocaleString()}</span>
              </div>
              <div className="w-full bg-[#292f2f] h-3 rounded-full overflow-hidden">
                <div
                  className="bg-[#00342b] h-full rounded-full transition-all duration-500"
                  style={{ width: `${budgetPercentage}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-3">
                <span className="text-[16px] text-[#00342b] font-semibold">
                  Safe to Spend: ${safeToSpend.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-[16px] text-[#3f4945] font-semibold">
                  {budgetPercentage}% used
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Recent Activity List */}
        <div className="xl:col-span-7">
          <section className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-8 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6 border-b-2 border-[#eeeef0] pb-4">
              <h2 className="text-[28px] md:text-[32px] font-bold text-[#1a1c1e]">
                Recent Activity
              </h2>
              <button
                onClick={() => onNavigate('history')}
                className="text-[#00342b] font-semibold text-[20px] hover:underline decoration-2 underline-offset-4 px-3 py-2 flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <span className="material-symbols-outlined text-[24px]">chevron_right</span>
              </button>
            </div>

            <div className="flex-1 flex flex-col space-y-1">
              {recentActivity.map((tx) => {
                const isPositive = tx.amount > 0;
                return (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-4 border-b border-[#eeeef0] last:border-b-0 min-h-[72px] hover:bg-[#f3f3f6] transition-colors px-3 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border border-[#bfc9c4] ${
                          isPositive ? 'bg-[#004d40] text-white' : 'bg-[#e8e8ea] text-[#3f4945]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[28px]">
                          {tx.categoryIcon}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-[20px] text-[#1a1c1e]">{tx.title}</p>
                        <p className="text-[18px] text-[#5c5f5f]">{tx.date}</p>
                      </div>
                    </div>
                    <div
                      className={`font-semibold text-[20px] ${
                        isPositive ? 'text-[#00342b]' : 'text-[#1a1c1e]'
                      }`}
                    >
                      {isPositive ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="mt-12 border-t-2 border-[#292f2f] pt-8 pb-12">
        <h2 className="text-[28px] md:text-[32px] font-bold text-[#1a1c1e] mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate('add')}
            className="bg-white border-2 border-[#292f2f] hover:border-[#00342b] text-[#1a1c1e] p-6 rounded-xl flex flex-col items-center justify-center gap-4 min-h-[140px] transition-all cursor-pointer group hover:bg-[#f3f3f6]"
          >
            <div className="w-16 h-16 rounded-full bg-[#e8e8ea] group-hover:bg-[#00342b] group-hover:text-white flex items-center justify-center transition-colors">
              <span className="material-symbols-outlined text-[32px]">send_money</span>
            </div>
            <span className="font-semibold text-[20px]">Send Money</span>
          </button>

          <button
            onClick={() => onNavigate('add')}
            className="bg-white border-2 border-[#292f2f] hover:border-[#00342b] text-[#1a1c1e] p-6 rounded-xl flex flex-col items-center justify-center gap-4 min-h-[140px] transition-all cursor-pointer group hover:bg-[#f3f3f6]"
          >
            <div className="w-16 h-16 rounded-full bg-[#e8e8ea] group-hover:bg-[#00342b] group-hover:text-white flex items-center justify-center transition-colors">
              <span className="material-symbols-outlined text-[32px]">receipt_long</span>
            </div>
            <span className="font-semibold text-[20px]">Pay Bills</span>
          </button>

          <button
            onClick={() => onNavigate('settings')}
            className="bg-white border-2 border-[#292f2f] hover:border-[#00342b] text-[#1a1c1e] p-6 rounded-xl flex flex-col items-center justify-center gap-4 min-h-[140px] transition-all cursor-pointer group hover:bg-[#f3f3f6]"
          >
            <div className="w-16 h-16 rounded-full bg-[#e8e8ea] group-hover:bg-[#00342b] group-hover:text-white flex items-center justify-center transition-colors">
              <span className="material-symbols-outlined text-[32px]">support_agent</span>
            </div>
            <span className="font-semibold text-[20px]">Contact Advisor</span>
          </button>
        </div>
      </div>
    </div>
  );
};
