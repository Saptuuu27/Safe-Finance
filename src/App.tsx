import React, { useState, useEffect } from 'react';
import { NavTab, Transaction } from './types';
import { INITIAL_TRANSACTIONS } from './data';
import { Sidebar, MobileHeader, BottomNav } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { AddTransactionView } from './components/AddTransactionView';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';
import { HelpModal } from './components/HelpModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('safe_finance_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved transactions:', e);
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  const [totalBalance, setTotalBalance] = useState<number>(() => {
    const saved = localStorage.getItem('safe_finance_balance');
    return saved ? parseFloat(saved) : 42500;
  });

  const [monthlyBudget, setMonthlyBudget] = useState<number>(() => {
    const saved = localStorage.getItem('safe_finance_budget');
    return saved ? parseFloat(saved) : 2000;
  });

  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('safe_finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('safe_finance_balance', totalBalance.toString());
  }, [totalBalance]);

  useEffect(() => {
    localStorage.setItem('safe_finance_budget', monthlyBudget.toString());
  }, [monthlyBudget]);

  // Calculate monthly spent
  const monthlySpent = transactions
    .filter((tx) => tx.amount < 0)
    .reduce((acc, tx) => acc + Math.abs(tx.amount), 0);

  const handleAddTransaction = (newTxData: Omit<Transaction, 'id' | 'rawDate'>) => {
    const newTx: Transaction = {
      ...newTxData,
      id: `tx-${Date.now()}`,
      rawDate: new Date(),
    };

    setTransactions((prev) => [newTx, ...prev]);
    setTotalBalance((prev) => prev + newTx.amount);
  };

  const handleAddFunds = () => {
    const amountStr = prompt('Enter amount to deposit ($):', '500');
    if (amountStr) {
      const amount = parseFloat(amountStr);
      if (!isNaN(amount) && amount > 0) {
        handleAddTransaction({
          title: 'Direct Deposit / Transfer',
          category: 'Income',
          amount: amount,
          date: 'Today, Just now',
          categoryIcon: 'arrow_downward',
        });
        alert(`Successfully added $${amount.toFixed(2)} to your total balance!`);
      }
    }
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all transactions to demo state?')) {
      setTransactions(INITIAL_TRANSACTIONS);
      setTotalBalance(42500);
      setMonthlyBudget(2000);
      localStorage.clear();
      alert('Demo data restored successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9fc] text-[#1a1c1e] font-sans flex flex-col antialiased selection:bg-[#00342b] selection:text-white">
      {/* Desktop Navigation Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenHelpModal={() => setIsHelpOpen(true)}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 lg:ml-80 min-h-screen pb-28 lg:pb-8">
        {/* Mobile Header Bar */}
        <MobileHeader onOpenMobileMenu={() => setIsHelpOpen(true)} />

        {/* Dynamic View Rendering */}
        {currentTab === 'dashboard' && (
          <DashboardView
            transactions={transactions}
            totalBalance={totalBalance}
            monthlySpent={monthlySpent}
            monthlyBudget={monthlyBudget}
            onNavigate={setCurrentTab}
            onAddFunds={handleAddFunds}
          />
        )}

        {currentTab === 'add' && (
          <AddTransactionView
            onAddTransaction={handleAddTransaction}
            onSuccess={() => setCurrentTab('dashboard')}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            transactions={transactions}
            onAddTransactionClick={() => setCurrentTab('add')}
          />
        )}

        {currentTab === 'settings' && (
          <SettingsView
            monthlyBudget={monthlyBudget}
            onUpdateBudget={setMonthlyBudget}
            onResetData={handleResetData}
            onOpenHelp={() => setIsHelpOpen(true)}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenHelpModal={() => setIsHelpOpen(true)}
      />

      {/* Help Modal */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}
