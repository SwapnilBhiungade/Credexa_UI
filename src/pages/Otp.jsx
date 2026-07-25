import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLoader } from '../context/LoaderContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';
import { ShieldCheck, Mail, ArrowLeft } from 'lucide-react';
import { BRAND_NAME } from '../config';

const Otp = () => {
  const { login } = useAuth();
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  useEffect(() => {
    const storedAccountNumber = sessionStorage.getItem('accountNumber');
    if (storedAccountNumber) {
      setIdentifier(storedAccountNumber);
      setOtpGenerated(true);
    }
  }, []);

  const handleGenerateOtp = async (e) => {
    e.preventDefault();
    if (!identifier) {
      toast.error('Email or Account Number is required');
      return;
    }

    showLoader('Generating OTP...');
    try {
      const response = await authService.generateOTP(identifier);
      toast.success(response.data?.message || 'OTP generated successfully! Check console/email.');
      setOtpGenerated(true);
      sessionStorage.setItem('accountNumber', identifier);
    } catch (error) {
      console.error('OTP Gen error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Failed to generate OTP';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value.substring(value.length - 1);
    setOtpValues(newOtpValues);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (!/^\d{6}$/.test(pastedData)) return;

    const newValues = pastedData.split('');
    setOtpValues(newValues);
    inputRefs.current[5].focus();
  };

  const handleVerifyOtp = async () => {
    const fullOtp = otpValues.join('');
    if (fullOtp.length !== 6) {
      toast.error('Please enter a 6-digit OTP');
      return;
    }

    showLoader('Verifying OTP...');
    try {
      const response = await authService.verifyOTP({
        identifier,
        otp: fullOtp
      });
      toast.success('Successfully logged in!');
      login(response.data.token);
      sessionStorage.removeItem('accountNumber');
      navigate('/dashboard');
    } catch (error) {
      console.error('OTP Verify error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'OTP verification failed';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  const handleBack = () => {
    sessionStorage.removeItem('accountNumber');
    setOtpGenerated(false);
    setOtpValues(['', '', '', '', '', '']);
  };

  return (
    <div className="flex items-center justify-center min-h-[75vh] w-full px-4 relative bg-[#f8f9fc]">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full bg-white border border-[#dedee5] p-8 rounded-[12px] relative z-10 whisper-shadow">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#7132f5]/10 text-[#7132f5] rounded-xl mb-4 border border-[#7132f5]/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">OTP Verification</h2>
          <p className="text-[#686b82] text-sm mt-1 text-center">
            {!otpGenerated ? 'Verify your identity to log in' : `We sent a verification code to ${identifier}`}
          </p>
        </div>

        {!otpGenerated ? (
          <form onSubmit={handleGenerateOtp} className="space-y-5 text-left">
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="identifier">
                Email / Account Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter email or account number"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px]"
            >
              Generate OTP
            </button>
          </form>
        ) : (
          <div className="space-y-6 text-left">
            <div className="flex justify-between gap-2" onPaste={handlePaste}>
              {otpValues.map((val, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  maxLength="1"
                  value={val}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-12 h-12 text-center text-xl font-bold bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all"
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              disabled={otpValues.join('').length !== 6}
              className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Verify OTP
            </button>

            <button
              onClick={handleBack}
              className="flex items-center justify-center gap-1.5 w-full py-2.5 border border-[#dedee5] hover:bg-slate-50 text-[#686b82] hover:text-[#101114] rounded-[12px] transition-all text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back / Change Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Otp;
