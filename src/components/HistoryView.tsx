import React, { useState } from 'react';
import { Transaction } from '../types';

interface HistoryViewProps {
  transactions: Transaction[];
  onAddTransactionClick: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  transactions,
  onAddTransactionClick,
}) => {
  const [timeFilter, setTimeFilter] = useState<'all' | 'month'>('month');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter transactions
  const filteredTransactions = transactions.filter((tx) => {
    if (categoryFilter !== 'all' && tx.category !== categoryFilter) {
      return false;
    }
    return true;
  });

  // Group transactions (e.g. Today, Yesterday, Earlier)
  const todayTxs = filteredTransactions.filter(
    (tx) => tx.date.startsWith('Today') || tx.date.includes('10:30')
  );
  const yesterdayTxs = filteredTransactions.filter(
    (tx) => tx.date.startsWith('Yesterday') || tx.date.includes('Oct 23')
  );
  const earlierTxs = filteredTransactions.filter(
    (tx) => !todayTxs.includes(tx) && !yesterdayTxs.includes(tx)
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-8 md:py-12 pb-32 md:pb-12">
      {/* Page Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-[36px] md:text-[48px] font-bold text-[#00342b] mb-2 leading-tight">
            Spending History
          </h1>
          <p className="text-[20px] text-[#3f4945]">Review your recent transactions.</p>
        </div>

        <div className="w-full md:w-auto flex gap-4">
          <button
            onClick={() => setTimeFilter(timeFilter === 'month' ? 'all' : 'month')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border-2 border-[#292f2f] text-[#00342b] font-semibold text-[20px] h-14 px-6 rounded-lg hover:bg-[#eeeef0] transition-colors cursor-pointer ${
              timeFilter === 'month' ? 'ring-2 ring-[#00342b] bg-[#e8e8ea]' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">calendar_month</span>
            <span>{timeFilter === 'month' ? 'This Month' : 'All Time'}</span>
          </button>

          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border-2 border-[#292f2f] text-[#00342b] font-semibold text-[20px] h-14 px-6 rounded-lg hover:bg-[#eeeef0] transition-colors cursor-pointer ${
              categoryFilter !== 'all' ? 'bg-[#00342b] text-white' : ''
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">filter_list</span>
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Filter Dropdown Modal/Panel */}
      {isFilterOpen && (
        <div className="mb-8 p-6 bg-white border-2 border-[#00342b] rounded-xl shadow-md">
          <h3 className="font-bold text-[20px] mb-4 text-[#1a1c1e]">Filter by Category</h3>
          <div className="flex flex-wrap gap-3">
            {['all', 'Food & Dining', 'Health', 'Bills & Utilities', 'Auto & Transport', 'Income'].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategoryFilter(cat);
                    setIsFilterOpen(false);
                  }}
                  className={`px-4 py-2 rounded-full font-semibold text-[18px] border-2 cursor-pointer transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#00342b] text-white border-[#00342b]'
                      : 'bg-white text-[#1a1c1e] border-[#292f2f] hover:bg-[#eeeef0]'
                  }`}
                >
                  {cat === 'all' ? 'All Categories' : cat}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Main Transaction Card List */}
      <section className="bg-white border-2 border-[#292f2f] rounded-xl p-6 md:p-10 shadow-sm">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-[64px] text-[#5c5f5f] mb-4">
              search_off
            </span>
            <p className="text-[24px] font-bold text-[#1a1c1e]">No transactions found</p>
            <p className="text-[18px] text-[#5c5f5f] mt-2 mb-6">
              Try clearing your category filter or add a new transaction.
            </p>
            <button
              onClick={onAddTransactionClick}
              className="px-6 py-3 bg-[#00342b] text-white font-semibold text-[18px] rounded-lg cursor-pointer hover:bg-[#004d40]"
            >
              Add New Transaction
            </button>
          </div>
        ) : (
          <>
            {/* Today Group */}
            {todayTxs.length > 0 && (
              <div className="mb-10">
                <h2 className="text-[28px] font-bold text-[#00342b] mb-4 border-b-2 border-[#292f2f] pb-2">
                  Today, Oct 24
                </h2>
                <ul className="flex flex-col">
                  {todayTxs.map((tx) => (
                    <li
                      key={tx.id}
                      className="flex items-center justify-between py-4 border-b border-[#292f2f] min-h-[72px] hover:bg-[#f3f3f6] px-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#eeeef0] border border-[#bfc9c4] flex items-center justify-center text-[#3f4945] shrink-0">
                          <span className="material-symbols-outlined text-[28px]">
                            {tx.categoryIcon}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-[20px] text-[#1a1c1e]">{tx.title}</p>
                          <p className="text-[18px] text-[#3f4945]">{tx.category}</p>
                        </div>
                      </div>
                      <p
                        className={`font-semibold text-[20px] ${
                          tx.amount > 0 ? 'text-[#00342b]' : 'text-[#1a1c1e]'
                        }`}
                      >
                        {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Yesterday Group */}
            {yesterdayTxs.length > 0 && (
              <div className="mb-10">
                <h2 className="text-[28px] font-bold text-[#00342b] mb-4 border-b-2 border-[#292f2f] pb-2">
                  Yesterday, Oct 23
                </h2>
                <ul className="flex flex-col">
                  {yesterdayTxs.map((tx) => (
                    <li
                      key={tx.id}
                      className="flex items-center justify-between py-4 border-b border-[#292f2f] min-h-[72px] hover:bg-[#f3f3f6] px-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#eeeef0] border border-[#bfc9c4] flex items-center justify-center text-[#3f4945] shrink-0">
                          <span className="material-symbols-outlined text-[28px]">
                            {tx.categoryIcon}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-[20px] text-[#1a1c1e]">{tx.title}</p>
                          <p className="text-[18px] text-[#3f4945]">{tx.category}</p>
                        </div>
                      </div>
                      <p
                        className={`font-semibold text-[20px] ${
                          tx.amount > 0 ? 'text-[#00342b]' : 'text-[#1a1c1e]'
                        }`}
                      >
                        {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Earlier Group */}
            {earlierTxs.length > 0 && (
              <div className="mb-6">
                <h2 className="text-[28px] font-bold text-[#00342b] mb-4 border-b-2 border-[#292f2f] pb-2">
                  Earlier
                </h2>
                <ul className="flex flex-col">
                  {earlierTxs.map((tx) => (
                    <li
                      key={tx.id}
                      className="flex items-center justify-between py-4 border-b border-[#292f2f] last:border-b-0 min-h-[72px] hover:bg-[#f3f3f6] px-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#eeeef0] border border-[#bfc9c4] flex items-center justify-center text-[#3f4945] shrink-0">
                          <span className="material-symbols-outlined text-[28px]">
                            {tx.categoryIcon}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-[20px] text-[#1a1c1e]">{tx.title}</p>
                          <p className="text-[18px] text-[#3f4945]">{tx.category}</p>
                        </div>
                      </div>
                      <p
                        className={`font-semibold text-[20px] ${
                          tx.amount > 0 ? 'text-[#00342b]' : 'text-[#1a1c1e]'
                        }`}
                      >
                        {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <button
                onClick={onAddTransactionClick}
                className="bg-white border-2 border-[#292f2f] text-[#00342b] font-semibold text-[20px] h-[56px] px-8 rounded-lg hover:bg-[#eeeef0] transition-colors cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[24px]">add</span>
                <span>Add More History</span>
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
};
