import React, { useState } from 'react';
import { CATEGORY_OPTIONS } from '../data';
import { Transaction } from '../types';

interface AddTransactionViewProps {
  onAddTransaction: (newTx: Omit<Transaction, 'id' | 'rawDate'>) => void;
  onSuccess: () => void;
}

export const AddTransactionView: React.FC<AddTransactionViewProps> = ({
  onAddTransaction,
  onSuccess,
}) => {
  const [amount, setAmount] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('food');
  const [titleInput, setTitleInput] = useState<string>('');
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      alert('Please enter a valid amount greater than zero.');
      return;
    }

    const categoryObj = CATEGORY_OPTIONS.find((c) => c.id === selectedCategory) || CATEGORY_OPTIONS[0];
    const finalAmount = transactionType === 'expense' ? -Math.abs(numericAmount) : Math.abs(numericAmount);
    
    const defaultTitle = titleInput.trim() || `${categoryObj.name} Transaction`;

    onAddTransaction({
      title: defaultTitle,
      category: categoryObj.name,
      amount: finalAmount,
      date: 'Today, Just now',
      categoryIcon: categoryObj.icon,
    });

    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      onSuccess();
    }, 1200);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-8 md:py-12">
      {/* Toast banner */}
      {showSuccessToast && (
        <div className="mb-6 bg-[#00342b] text-white p-4 rounded-xl flex items-center justify-center gap-3 font-semibold text-[20px] shadow-lg animate-bounce">
          <span className="material-symbols-outlined text-[32px]">check_circle</span>
          <span>Transaction saved successfully!</span>
        </div>
      )}

      <div className="bg-white rounded-xl border-2 border-[#292f2f] p-6 md:p-10 space-y-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-[32px] md:text-[36px] font-bold text-[#00342b] mb-2">
            New Transaction
          </h1>
          <p className="text-[18px] text-[#5c5f5f]">
            Record a new expense or income deposit securely.
          </p>
        </div>

        {/* Expense vs Income Toggle */}
        <div className="flex justify-center border-2 border-[#292f2f] rounded-lg p-1 bg-[#f9f9fc]">
          <button
            type="button"
            onClick={() => setTransactionType('expense')}
            className={`flex-1 py-3 rounded-md font-bold text-[18px] transition-all cursor-pointer flex items-center justify-center gap-2 ${
              transactionType === 'expense'
                ? 'bg-[#00342b] text-white shadow-sm'
                : 'text-[#5c5f5f] hover:text-[#1a1c1e]'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">remove_circle_outline</span>
            <span>Expense</span>
          </button>
          <button
            type="button"
            onClick={() => setTransactionType('income')}
            className={`flex-1 py-3 rounded-md font-bold text-[18px] transition-all cursor-pointer flex items-center justify-center gap-2 ${
              transactionType === 'income'
                ? 'bg-[#00342b] text-white shadow-sm'
                : 'text-[#5c5f5f] hover:text-[#1a1c1e]'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">add_circle_outline</span>
            <span>Income</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Amount Input */}
          <div className="text-center pt-2">
            <label htmlFor="amount" className="block font-semibold text-[20px] text-[#5c5f5f] mb-3">
              Enter Amount
            </label>
            <div className="flex items-center justify-center">
              <span className="text-[48px] md:text-[56px] font-bold text-[#1a1c1e] mr-2">$</span>
              <input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                autoFocus
                required
                className="w-56 text-center text-[48px] md:text-[56px] font-bold bg-transparent border-0 border-b-4 border-[#292f2f] focus:border-[#00342b] focus:ring-0 p-0 text-[#1a1c1e] placeholder-[#dadadc] appearance-none outline-none"
              />
            </div>
          </div>

          {/* Optional Title input */}
          <div>
            <label htmlFor="title" className="block font-semibold text-[20px] text-[#1a1c1e] mb-2">
              Description / Merchant Name (Optional)
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Grocery Store, Medical Bill"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              className="w-full h-14 text-[20px] px-4 rounded-lg border-2 border-[#292f2f] focus:border-[#00342b] focus:outline-none bg-white text-[#1a1c1e]"
            />
          </div>

          {/* Select Category */}
          <div>
            <h2 className="font-semibold text-[20px] text-[#1a1c1e] mb-4 text-center">
              Select Category
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {CATEGORY_OPTIONS.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex flex-col items-center justify-center p-4 min-h-[100px] rounded-lg border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#e2e2e5] border-[#00342b] ring-2 ring-[#00342b]'
                        : 'bg-white border-[#292f2f] hover:bg-[#eeeef0]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[32px] mb-2 text-[#00342b]">
                      {cat.icon}
                    </span>
                    <span className="font-bold text-[18px] text-[#1a1c1e]">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Action */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full min-h-[64px] bg-[#00342b] text-white font-semibold text-[20px] rounded-lg hover:bg-[#004d40] transition-colors focus:ring-4 focus:ring-[#94d3c1] focus:outline-none shadow-sm flex items-center justify-center gap-3 cursor-pointer active:scale-[0.99]"
            >
              <span className="material-symbols-outlined text-[28px]">check_circle</span>
              <span>Save Transaction</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
