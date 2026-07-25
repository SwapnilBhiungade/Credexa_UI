import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoader } from '../context/LoaderContext';
import apiService from '../services/apiService';
import { toast } from 'react-toastify';
import { KeyRound, Lock, ShieldCheck, RefreshCw } from 'lucide-react';

const AccountPin = () => {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const [loadingStatus, setLoadingStatus] = useState(true);
  const [showGenerateForm, setShowGenerateForm] = useState(true);

  // Form fields
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Check if user already has a PIN
    apiService.checkPinCreated()
      .then((res) => {
        if (typeof res.data === 'string') {
          if (res.data.includes('not been created')) {
            setShowGenerateForm(true);
          } else {
            setShowGenerateForm(false);
          }
        } else if (res.data && res.data.hasPIN) {
          setShowGenerateForm(false);
        } else {
          setShowGenerateForm(true);
        }
        setLoadingStatus(false);
      })
      .catch((err) => {
        console.error('Error checking PIN status:', err);
        setShowGenerateForm(true);
        setLoadingStatus(false);
      });
  }, []);

  const validateGenerate = () => {
    const errs = {};
    if (!newPin || newPin.length !== 4 || !/^\d+$/.test(newPin)) {
      errs.newPin = 'PIN must be exactly 4 digits';
    }
    if (newPin !== confirmPin) {
      errs.confirmPin = 'PINs do not match';
    }
    if (!password) {
      errs.password = 'Account password is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateChange = () => {
    const errs = {};
    if (!oldPin || oldPin.length !== 4 || !/^\d+$/.test(oldPin)) {
      errs.oldPin = 'Old PIN must be exactly 4 digits';
    }
    if (!newPin || newPin.length !== 4 || !/^\d+$/.test(newPin)) {
      errs.newPin = 'New PIN must be exactly 4 digits';
    }
    if (!password) {
      errs.password = 'Account password is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleGeneratePin = async (e) => {
    e.preventDefault();
    if (!validateGenerate()) return;

    showLoader('Generating PIN...');
    try {
      await apiService.createPin(newPin, password);
      toast.success('PIN generated successfully');
      navigate('/dashboard');
    } catch (error) {
      console.error('PIN gen error:', error);
      const errMsg = error.response?.data?.message || error.response?.data?.error || error.response?.data || 'Failed to generate PIN';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  const handleChangePin = async (e) => {
    e.preventDefault();
    if (!validateChange()) return;

    showLoader('Updating PIN...');
    try {
      await apiService.updatePin(oldPin, newPin, password);
      toast.success('PIN updated successfully');
      navigate('/dashboard');
    } catch (error) {
      console.error('PIN change error:', error);
      const errMsg = error.response?.data?.message || error.response?.data?.error || error.response?.data || 'Failed to update PIN';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  if (loadingStatus) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] w-full bg-[#f8f9fc]">
        <div className="w-10 h-10 border-4 border-[#7132f5] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh] w-full px-4 relative bg-[#f8f9fc]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full bg-white border border-[#dedee5] p-8 rounded-[12px] relative z-10 whisper-shadow">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-xl mb-4">
            {showGenerateForm ? <ShieldCheck className="w-8 h-8" /> : <RefreshCw className="w-8 h-8" />}
          </div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">
            {showGenerateForm ? 'Create PIN' : 'Change PIN'}
          </h2>
          <p className="text-[#686b82] text-sm mt-1 text-center">
            {showGenerateForm
              ? 'Secure your transaction channels'
              : 'Update your current transaction PIN'}
          </p>
        </div>

        {showGenerateForm ? (
          <form onSubmit={handleGeneratePin} className="space-y-5 text-left">
            {/* New PIN */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="newPin">
                New 4-Digit PIN
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <KeyRound className="w-5 h-5" />
                </span>
                <input
                  id="newPin"
                  type="password"
                  maxLength="4"
                  value={newPin}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || /^\d+$/.test(val)) setNewPin(val);
                  }}
                  placeholder="Enter 4-digit PIN"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.newPin && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.newPin}</p>}
            </div>

            {/* Confirm PIN */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="confirmPin">
                Confirm 4-Digit PIN
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <KeyRound className="w-5 h-5" />
                </span>
                <input
                  id="confirmPin"
                  type="password"
                  maxLength="4"
                  value={confirmPin}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || /^\d+$/.test(val)) setConfirmPin(val);
                  }}
                  placeholder="Re-enter 4-digit PIN"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.confirmPin && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.confirmPin}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="password">
                Account Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter account password"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.password && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20"
            >
              Generate PIN
            </button>
          </form>
        ) : (
          <form onSubmit={handleChangePin} className="space-y-5 text-left">
            {/* Old PIN */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="oldPin">
                Old 4-Digit PIN
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <KeyRound className="w-5 h-5" />
                </span>
                <input
                  id="oldPin"
                  type="password"
                  maxLength="4"
                  value={oldPin}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || /^\d+$/.test(val)) setOldPin(val);
                  }}
                  placeholder="Enter old 4-digit PIN"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.oldPin && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.oldPin}</p>}
            </div>

            {/* New PIN */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="newPin">
                New 4-Digit PIN
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <KeyRound className="w-5 h-5" />
                </span>
                <input
                  id="newPin"
                  type="password"
                  maxLength="4"
                  value={newPin}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || /^\d+$/.test(val)) setNewPin(val);
                  }}
                  placeholder="Enter new 4-digit PIN"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.newPin && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.newPin}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="password">
                Account Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter account password"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
              {errors.password && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20"
            >
              Update PIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AccountPin;
