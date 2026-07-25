import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoader } from '../context/LoaderContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { ShieldCheck, User, Mail, Globe, Phone, MapPin, Lock, Wallet, ArrowRight, ShieldAlert } from 'lucide-react';
import { BRAND_NAME } from '../config';

const StrongPasswordRegx = /^(?=[^A-Z]*[A-Z])(?=[^a-z]*[a-z])(?=\D*\d).{8,}$/;

const countries = [
  { code: 'US', name: 'United States (+1)' },
  { code: 'IN', name: 'India (+91)' },
  { code: 'GB', name: 'United Kingdom (+44)' },
  { code: 'CA', name: 'Canada (+1)' },
  { code: 'AU', name: 'Australia (+61)' },
  { code: 'FR', name: 'France (+33)' },
  { code: 'DE', name: 'Germany (+49)' },
  { code: 'SX', name: 'Sint Maarten (+1)' }
];

const Register = () => {
  const { showLoader, hideLoader } = useLoader();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('US');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [showRegistrationData, setShowRegistrationData] = useState(false);
  const [registrationData, setRegistrationData] = useState(null);

  const validate = () => {
    const errs = {};
    if (!name) errs.name = 'Name is required';
    if (!email) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!countryCode) errs.countryCode = 'Country Code is required';
    
    if (!phoneNumber) {
      errs.phoneNumber = 'Phone number is required';
    } else {
      try {
        if (!isValidPhoneNumber(phoneNumber, countryCode)) {
          errs.phoneNumber = 'Please enter a valid phone number for the selected country';
        }
      } catch (e) {
        errs.phoneNumber = 'Invalid phone number format';
      }
    }

    if (!address) errs.address = 'Address is required';

    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters long';
    } else if (password.length > 127) {
      errs.password = 'Password must be at most 127 characters';
    } else if (!StrongPasswordRegx.test(password)) {
      errs.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    if (!confirmPassword) {
      errs.confirmPassword = 'Confirm Password is required';
    } else if (password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    showLoader('Registering...');
    try {
      const payload = {
        name,
        email,
        countryCode,
        phoneNumber,
        address,
        password,
        confirmPassword
      };
      const response = await authService.registerUser(payload);
      setRegistrationData(response.data);
      setShowRegistrationData(true);
      toast.success('Registration successful!');
    } catch (error) {
      console.error('Registration error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Registration failed';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[85vh] w-full px-4 relative py-12 bg-[#f8f9fc]">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="max-w-xl w-full bg-white border border-[#dedee5] p-8 rounded-[12px] relative z-10 whisper-shadow">
        {!showRegistrationData ? (
          <>
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-[#7132f5]/10 text-[#7132f5] rounded-xl mb-4 border border-[#7132f5]/20">
                <Wallet className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">Create Account</h2>
              <p className="text-[#686b82] text-sm mt-1">Open a premium {BRAND_NAME} account today</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="name">
                    Name
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                      <User className="w-5 h-5" />
                    </span>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.name && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.name}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                      <Mail className="w-5 h-5" />
                    </span>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.email && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="countryCode">
                    Country
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                      <Globe className="w-5 h-5" />
                    </span>
                    <select
                      id="countryCode"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all text-sm appearance-none cursor-pointer"
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code} className="bg-white text-[#101114]">
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="phoneNumber">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                      <Phone className="w-5 h-5" />
                    </span>
                    <input
                      id="phoneNumber"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Enter phone number"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.phoneNumber && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.phoneNumber}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="address">
                    Physical Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#686b82]">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <input
                      id="address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter street address, city, country"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.address && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.address}</p>}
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
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Choose password"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.password && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.password}</p>}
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
                      placeholder="Repeat password"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    />
                  </div>
                  {errors.confirmPassword && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.confirmPassword}</p>}
                </div>
              </div>

              {password && !StrongPasswordRegx.test(password) && (
                <div className="p-3.5 bg-red-50 border border-red-100 rounded-[12px] text-left text-xs text-red-700 space-y-1">
                  <p className="font-bold flex items-center gap-1.5 mb-1.5">
                    <ShieldAlert className="w-4 h-4" />
                    Password requirements:
                  </p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    <li className={/^(?=.*[A-Z])/.test(password) ? 'text-slate-400 line-through' : ''}>At least one uppercase letter</li>
                    <li className={/^(?=.*[a-z])/.test(password) ? 'text-slate-400 line-through' : ''}>At least one lowercase letter</li>
                    <li className={/^(?=.*\d)/.test(password) ? 'text-slate-400 line-through' : ''}>At least one digit</li>
                    <li className={password.length >= 8 ? 'text-slate-400 line-through' : ''}>At least 8 characters long</li>
                  </ul>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 hover:-translate-y-[1px] mt-4"
              >
                Create Free Account
              </button>
            </form>

            <div className="mt-6 text-center text-sm font-semibold">
              <span className="text-[#686b82]">Already have an account? </span>
              <Link to="/login" className="text-[#7132f5] hover:text-[#5b1ecf] transition-colors">
                Sign In
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center">
            <div className="p-3 bg-green-100 border border-green-200 text-[#026b3f] rounded-full mb-4 shadow-lg shadow-green-100">
              <ShieldCheck className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-[#101114] tracking-tight mb-4 text-center font-display">Registration Successful!</h3>
            
            <div className="w-full bg-[#f8f9fc] border border-[#dedee5] rounded-[12px] p-5 mb-6 text-left space-y-3.5">
              <div>
                <p className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Account Holder</p>
                <p className="text-sm font-semibold text-[#101114] mt-0.5">{registrationData?.name}</p>
              </div>
              <div className="border-t border-[#dedee5] pt-3">
                <p className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Email Address</p>
                <p className="text-sm font-semibold text-[#101114] mt-0.5">{registrationData?.email}</p>
              </div>
              <div className="border-t border-[#dedee5] pt-3">
                <p className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Generated Account Number</p>
                <p className="text-sm font-mono font-bold text-[#7132f5] mt-0.5 select-all">{registrationData?.accountNumber}</p>
              </div>
              <div className="border-t border-[#dedee5] pt-3">
                <p className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Assigned Branch & IFSC</p>
                <p className="text-sm font-semibold text-[#101114] mt-0.5">
                  {registrationData?.branch} (IFSC: {registrationData?.ifscCode})
                </p>
              </div>
            </div>

            <Link
              to="/login"
              className="flex items-center justify-center gap-1.5 w-full py-3 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20"
            >
              Continue to Sign In
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
