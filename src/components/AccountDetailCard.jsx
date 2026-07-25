import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import { toast } from 'react-toastify';
import { Wallet } from 'lucide-react';

const AccountDetailCard = () => {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    apiService.getAccountDetails()
      .then((res) => setAccount(res.data))
      .catch((err) => {
        console.error('Error fetching account details:', err);
        toast.error('Error fetching account details');
      });
  }, []);

  const formatCurrency = (val) => {
    if (val === undefined || val === null) return '₹0.00';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(val);
  };

  return (
    <div className="w-full bg-white border border-[#dedee5] rounded-[12px] p-6 shadow-sm whisper-shadow h-full flex flex-col justify-between text-left relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#7132f5]/5 rounded-full blur-xl"></div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Available Balance</span>
          <div className="p-2 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-xl">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-[#101114] tracking-tight mb-6 font-display">
          {formatCurrency(account?.balance)}
        </h2>

        <div className="grid grid-cols-2 gap-y-4 gap-x-6">
          <div>
            <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Account Number</p>
            <p className="text-sm font-mono font-bold text-[#101114] mt-0.5">{account?.accountNumber || '-'}</p>
          </div>

          <div>
            <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Account Type</p>
            <p className="text-sm font-semibold text-[#101114] mt-0.5 uppercase">{account?.accountType || '-'}</p>
          </div>

          <div className="border-t border-[#dedee5] pt-3">
            <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Assigned Branch</p>
            <p className="text-sm font-semibold text-[#101114] mt-0.5">{account?.branch || '-'}</p>
          </div>

          <div className="border-t border-[#dedee5] pt-3">
            <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">IFSC Code</p>
            <p className="text-sm font-mono font-bold text-[#7132f5] mt-0.5">{account?.ifscCode || '-'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetailCard;
