import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import TransactionLineChart from '../components/TransactionLineChart';
import MonthlyTransactionChart from '../components/MonthlyTransactionChart';
import DailyTransactionPieChart from '../components/DailyTransactionPieChart';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_NAME } from '../config';
import * as XLSX from 'xlsx';
import { Download, Filter, Receipt } from 'lucide-react';
import { toast } from 'react-toastify';

const getAccountNumberFromToken = () => {
  const token = localStorage.getItem(TOKEN_NAME);
  if (token) {
    try {
      const decoded = jwtDecode(token);
      return decoded.sub;
    } catch (e) {
      console.error(e);
    }
  }
  return null;
};

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState('');
  const [userAccountNumber, setUserAccountNumber] = useState(null);

  useEffect(() => {
    setUserAccountNumber(getAccountNumberFromToken());
    apiService.getTransactions()
      .then((res) => {
        setTransactions(res.data);
        setFilteredTransactions(res.data);
      })
      .catch((err) => {
        console.error('Error fetching transactions:', err);
        toast.error('Error fetching transactions history');
      });
  }, []);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setFilterCriteria(value);

    if (!value) {
      setFilteredTransactions(transactions);
    } else {
      const filtered = transactions.filter((t) => {
        if (value === 'Deposit') return t.transactionType === 'CASH_DEPOSIT';
        if (value === 'Withdrawal') return t.transactionType === 'CASH_WITHDRAWAL';
        if (value === 'Transfer') return t.transactionType === 'CASH_TRANSFER';
        return true;
      });
      setFilteredTransactions(filtered);
    }
  };

  const getTransactionStatus = (t) => {
    let type = t.transactionType.slice(5).toLowerCase();
    if (type === 'transfer' && t.targetAccountNumber === userAccountNumber) {
      return 'Credit';
    }
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const getStatusBadgeStyle = (status) => {
    const styles = {
      Deposit: 'bg-[rgba(20,158,97,0.16)] text-[#026b3f] rounded-[6px]',
      Credit: 'bg-[rgba(20,158,97,0.16)] text-[#026b3f] rounded-[6px]',
      Withdrawal: 'bg-[rgba(104,107,130,0.12)] text-[#484b5e] rounded-[8px]',
      Transfer: 'bg-[rgba(104,107,130,0.12)] text-[#484b5e] rounded-[8px]'
    };
    return styles[status] || 'bg-slate-100 text-slate-700 rounded-[8px]';
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(val);
  };

  const exportToExcel = () => {
    if (transactions.length === 0) {
      toast.warning('No transaction logs to export');
      return;
    }
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Transactions');
    XLSX.writeFile(wb, 'transactions.xlsx');
    toast.success('Successfully exported transaction logs to Excel!');
  };

  return (
    <div className="space-y-6 bg-[#f8f9fc] text-left">
      {transactions.length > 0 && (
        <div className="space-y-6">
          <TransactionLineChart transactions={transactions} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MonthlyTransactionChart transactions={transactions} />
            <DailyTransactionPieChart transactions={transactions} />
          </div>
        </div>
      )}

      <div className="bg-white border border-[#dedee5] p-6 rounded-[12px] shadow-sm whisper-shadow space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#7132f5]" />
            <h3 className="text-lg font-bold text-[#101114] tracking-tight font-display">Transaction Logs</h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex items-center">
              <Filter className="absolute left-3 w-4 h-4 text-[#686b82]" />
              <select
                value={filterCriteria}
                onChange={handleFilterChange}
                className="pl-9 pr-8 py-2 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] text-xs font-semibold appearance-none cursor-pointer"
              >
                <option value="">All Transactions</option>
                <option value="Deposit">Deposits</option>
                <option value="Withdrawal">Withdrawals</option>
                <option value="Transfer">Transfers / Credits</option>
              </select>
            </div>

            <button
              onClick={exportToExcel}
              className="flex items-center gap-1.5 px-4 py-2 border border-[#dedee5] bg-white hover:bg-slate-50 text-[#686b82] hover:text-[#101114] rounded-[12px] transition-all text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export to Excel
            </button>
          </div>
        </div>

        {filteredTransactions.length > 0 ? (
          <div className="overflow-x-auto w-full border border-[#dedee5] rounded-[12px]">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#f8f9fc] text-xs font-semibold text-[#686b82] uppercase tracking-wider border-b border-[#dedee5]">
                  <th className="px-5 py-4">ID</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Source Account</th>
                  <th className="px-5 py-4">Target Account</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dedee5] bg-white">
                {filteredTransactions.map((t) => {
                  const status = getTransactionStatus(t);
                  return (
                    <tr key={t.id} className="text-[#101114] hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 font-mono font-medium">{t.id}</td>
                      <td className="px-5 py-4 font-bold text-[#101114]">{formatCurrency(t.amount)}</td>
                      <td className="px-5 py-4 text-[#686b82]">
                        {new Date(t.transactionDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 border border-transparent text-xs font-bold ${getStatusBadgeStyle(status)}`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-[#686b82]">{t.sourceAccountNumber}</td>
                      <td className="px-5 py-4 font-mono text-[#686b82]">{t.targetAccountNumber || '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-[#686b82] font-semibold text-sm">
            No transaction records found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
