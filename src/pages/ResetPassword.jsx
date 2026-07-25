import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoader } from '../context/LoaderContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';
import { KeyRound, Mail, ShieldAlert, Lock, ArrowLeft } from 'lucide-react';

const StrongPasswordRegx = /^(?=[^A-Z]*[A-Z])(?=[^a-z]*[a-z])(?=\D*\d).{8,}$/;

const ResetPassword = () => {
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [showNewPasswordForm, setShowNewPasswordForm] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordErrors, setPasswordErrors] = useState({});

  const inputRefs = useRef([]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!identifier) {
      toast.error('Email or Account Number is required');
      return;
    }

    showLoader('Sending OTP...');
    try {
      const response = await authService.sendOtpForPasswordReset(identifier);
      toast.success(response.data?.message || 'OTP sent successfully. Check your email!');
      setOtpSent(true);
    } catch (error) {
      console.error('Send OTP error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Failed to send OTP';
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
      const response = await authService.verifyOtpForPasswordReset(identifier, fullOtp);
      toast.success('OTP Verified!');
      setResetToken(response.data.passwordResetToken);
      setShowNewPasswordForm(true);
    } catch (error) {
      console.error('Verify OTP error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'OTP verification failed';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  const validatePassword = () => {
    const errs = {};
    if (!newPassword) {
      errs.newPassword = 'Password is required';
    } else if (newPassword.length < 8) {
      errs.newPassword = 'Password must be at least 8 characters long';
    } else if (newPassword.length > 127) {
      errs.newPassword = 'Password must be at most 127 characters long';
    } else if (!StrongPasswordRegx.test(newPassword)) {
      errs.newPassword = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    if (!confirmPassword) {
      errs.confirmPassword = 'Confirm Password is required';
    } else if (newPassword !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!validatePassword()) return;

    showLoader('Updating password...');
    try {
      await authService.resetPassword(identifier, resetToken, newPassword);
      toast.success('Password reset successfully!');
      navigate('/login');
    } catch (error) {
      console.error('Reset password error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Failed to reset password';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[75vh] w-full px-4 relative bg-[#f8f9fc]">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full bg-white border border-[#dedee5] p-8 rounded-[12px] relative z-10 whisper-shadow">
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#7132f5]/10 text-[#7132f5] rounded-xl mb-4 border border-[#7132f5]/20">
            <KeyRound className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">Reset Password</h2>
          <p className="text-[#686b82] text-sm mt-1 text-center">
            {showNewPasswordForm
              ? 'Choose a secure new password'
              : !otpSent
              ? 'Enter email or account number to receive OTP'
              : `We sent a code to ${identifier}`}
          </p>
        </div>

        {!showNewPasswordForm ? (
          <div className="text-left">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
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
                  Send OTP
                </button>
              </form>
            ) : (
              <div className="space-y-6">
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
                  onClick={() => setOtpSent(false)}
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 border border-[#dedee5] hover:bg-slate-50 text-[#686b82] hover:text-[#101114] rounded-[12px] transition-all text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change Email / Account
                </button>
              </div>
            )}
            <Link to="/login" className="block text-center mt-6 text-[#7132f5] hover:text-[#5b1ecf] text-sm font-semibold transition-colors">
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-5 text-left">
            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="newPassword">
                New Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                />
              </div>
              {passwordErrors.newPassword && (
                <p className="text-red-600 text-xs mt-1.5 text-left flex items-start gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  {passwordErrors.newPassword}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                />
              </div>
              {passwordErrors.confirmPassword && (
                <p className="text-red-600 text-xs mt-1.5 text-left flex items-start gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  {passwordErrors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px]"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
