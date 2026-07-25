import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoader } from '../context/LoaderContext';
import apiService from '../services/apiService';
import { toast } from 'react-toastify';
import { ArrowLeftRight, IndianRupee, Key, UserCheck } from 'lucide-react';

const FundTransfer = () => {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState('');
  const [targetAccountNumber, setTargetAccountNumber] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!amount || Number(amount) <= 0) {
      errs.amount = 'Please enter a valid positive transfer amount';
    }
    if (!pin || pin.length !== 4) {
      errs.pin = 'PIN must be exactly 4 digits';
    }
    if (!targetAccountNumber) {
      errs.targetAccountNumber = 'Beneficiary Account Number is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    showLoader('Initiating transfer...');
    try {
      const response = await apiService.fundTransfer(amount, pin, targetAccountNumber);
      toast.success(response.data?.msg || 'Transfer completed successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Transfer error:', error);
      const errMsg = error.response?.data?.message || error.response?.data?.error || error.response?.data || 'Transfer failed';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] w-full px-4 relative bg-[#f8f9fc]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full bg-white border border-[#dedee5] p-8 rounded-[12px] relative z-10 whisper-shadow">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-xl mb-4">
            <ArrowLeftRight className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">Fund Transfer</h2>
          <p className="text-[#686b82] text-sm mt-1">Send funds securely to other accounts</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* Target Account */}
          <div>
            <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="targetAccountNumber">
              Beneficiary Account Number
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                <UserCheck className="w-5 h-5" />
              </span>
              <input
                id="targetAccountNumber"
                type="text"
                value={targetAccountNumber}
                onChange={(e) => setTargetAccountNumber(e.target.value)}
                placeholder="Enter beneficiary account number"
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                required
              />
            </div>
            {errors.targetAccountNumber && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.targetAccountNumber}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="amount">
              Transfer Amount (INR)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                <IndianRupee className="w-5 h-5" />
              </span>
              <input
                id="amount"
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter transfer amount"
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                required
              />
            </div>
            {errors.amount && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.amount}</p>}
          </div>

          {/* PIN */}
          <div>
            <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="pin">
              4-Digit PIN
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                <Key className="w-5 h-5" />
              </span>
              <input
                id="pin"
                type="password"
                maxLength="4"
                value={pin}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '' || /^\d+$/.test(val)) {
                    setPin(val);
                  }
                }}
                placeholder="Enter account PIN"
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                required
              />
            </div>
            {errors.pin && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.pin}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px]"
          >
            Confirm Transfer
          </button>
        </form>
      </div>
    </div>
  );
};

export default FundTransfer;
