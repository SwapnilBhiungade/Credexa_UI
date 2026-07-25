import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLoader } from '../context/LoaderContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Lock, User, Wallet } from 'lucide-react';
import { BRAND_NAME } from '../config';

const Login = () => {
  const { login } = useAuth();
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!identifier) tempErrors.identifier = 'Email or Account Number is required';
    if (!password) tempErrors.password = 'Password is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    showLoader('Authenticating...');
    try {
      const response = await authService.login(identifier, password);
      const token = response.data.token;
      login(token);
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Login failed. Please verify credentials.';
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
            <Wallet className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">Welcome Back</h2>
          <p className="text-[#686b82] text-sm mt-1">Access your secure {BRAND_NAME} account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div>
            <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="identifier">
              Email / Account Number
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                <User className="w-5 h-5" />
              </span>
              <input
                id="identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter email or account number"
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
              />
            </div>
            {errors.identifier && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.identifier}</p>}
          </div>

          <div>
            <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                <Lock className="w-5 h-5" />
              </span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-11 pr-12 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#686b82] hover:text-[#101114] transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1.5 text-left">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px]"
          >
            Login to Account
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm font-semibold">
          <Link to="/login/otp" className="text-[#7132f5] hover:text-[#5b1ecf] transition-colors">
            Login via OTP
          </Link>
          <Link to="/forget-password" className="text-[#686b82] hover:text-[#101114] transition-colors">
            Forgot Password?
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-[#dedee5] text-center text-sm text-[#686b82]">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#7132f5] hover:text-[#5b1ecf] font-semibold transition-colors">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
