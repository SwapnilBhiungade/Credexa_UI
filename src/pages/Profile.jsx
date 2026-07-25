import React, { useState, useEffect } from 'react';
import { useLoader } from '../context/LoaderContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { User, Mail, Globe, Phone, MapPin, ShieldAlert, Edit3, X, Save, Lock } from 'lucide-react';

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

const Profile = () => {
  const { showLoader, hideLoader } = useLoader();

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profile, setProfile] = useState({});
  const [showEditForm, setShowEditForm] = useState(false);

  // Edit fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('US');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({});

  const loadProfile = () => {
    authService.getUserDetails()
      .then((res) => {
        setProfile(res.data);
        // Pre-populate edit fields
        setName(res.data.name || '');
        setEmail(res.data.email || '');
        setCountryCode(res.data.countryCode || 'US');
        setPhoneNumber(res.data.phoneNumber || '');
        setAddress(res.data.address || '');
        setLoadingProfile(false);
      })
      .catch((err) => {
        console.error('Error fetching user profile:', err);
        toast.error('Failed to load profile details');
        setLoadingProfile(false);
      });
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const validate = () => {
    const errs = {};
    if (!name) errs.name = 'Name is required';
    if (!email) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!countryCode) errs.countryCode = 'Country is required';

    if (!phoneNumber) {
      errs.phoneNumber = 'Phone number is required';
    } else {
      try {
        if (!isValidPhoneNumber(phoneNumber, countryCode)) {
          errs.phoneNumber = 'Please enter a valid phone number for selected country';
        }
      } catch (e) {
        errs.phoneNumber = 'Invalid phone number format';
      }
    }

    if (!password) {
      errs.password = 'Password is required to verify identity';
    } else if (password.length < 8) {
      errs.password = 'Password must be at least 8 characters long';
    } else if (password.length > 127) {
      errs.password = 'Password must be at most 127 characters';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    showLoader('Updating profile...');
    try {
      const payload = {
        name,
        email,
        countryCode,
        phoneNumber,
        address,
        password
      };
      const response = await authService.updateUserProfile(payload);
      setProfile(response.data);
      setShowEditForm(false);
      setPassword('');
      toast.success('Profile updated successfully!');
      loadProfile();
    } catch (error) {
      console.error('Update profile error:', error);
      const errMsg = error.response?.data?.message || error.response?.data || 'Failed to update profile';
      toast.error(errMsg);
    } finally {
      hideLoader();
    }
  };

  const handleToggleEdit = () => {
    // Reset values to current profile state
    setName(profile.name || '');
    setEmail(profile.email || '');
    setCountryCode(profile.countryCode || 'US');
    setPhoneNumber(profile.phoneNumber || '');
    setAddress(profile.address || '');
    setPassword('');
    setErrors({});
    setShowEditForm(!showEditForm);
  };

  if (loadingProfile) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] w-full bg-[#f8f9fc]">
        <div className="w-10 h-10 border-4 border-[#7132f5] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 relative bg-[#f8f9fc]">
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>

      <div className="flex items-center justify-between mb-8 relative z-10 text-left">
        <div>
          <h2 className="text-3xl font-bold text-[#101114] tracking-tight font-display">User Profile</h2>
          <p className="text-[#686b82] text-sm mt-1">
            {showEditForm ? 'Modify your account profile information' : 'View your personal and account credentials'}
          </p>
        </div>
      </div>

      <div className="relative z-10">
        {!showEditForm ? (
          <div className="bg-white border border-[#dedee5] p-8 rounded-[12px] shadow-sm whisper-shadow space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Full Name</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.name}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Email Address</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.email}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Country</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.countryCode || 'N/A'}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Phone Number</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.phoneNumber}</span>
              </div>

              <div className="md:col-span-2">
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Home Address</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.address}</span>
              </div>

              <div className="md:col-span-2 border-t border-[#dedee5] my-2"></div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Account Number</span>
                <span className="text-base font-mono font-bold text-[#101114] block mt-0.5 select-all">{profile.accountNumber}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Account Type</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5 uppercase">{profile.accountType || 'N/A'}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Assigned Branch</span>
                <span className="text-base font-semibold text-[#101114] block mt-0.5">{profile.branch || 'N/A'}</span>
              </div>

              <div>
                <span className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">IFSC Code</span>
                <span className="text-base font-mono font-bold text-[#7132f5] block mt-0.5">{profile.ifscCode || 'N/A'}</span>
              </div>
            </div>

            <div className="flex justify-start pt-4">
              <button
                onClick={handleToggleEdit}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-[#7132f5] hover:bg-[#5b1ecf] hover:shadow-lg hover:shadow-[#7132f5]/20 text-white font-semibold rounded-[12px] transition-all"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpdateProfile} className="bg-white border border-[#dedee5] p-8 rounded-[12px] shadow-sm whisper-shadow space-y-5 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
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
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all text-sm"
                  />
                </div>
                {errors.name && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.name}</p>}
              </div>

              {/* Email */}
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
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all text-sm"
                  />
                </div>
                {errors.email && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.email}</p>}
              </div>

              {/* Country */}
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

              {/* Phone */}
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
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all text-sm"
                  />
                </div>
                {errors.phoneNumber && <p className="text-red-600 text-xs mt-1.5 text-left">{errors.phoneNumber}</p>}
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="address">
                  Home Address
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
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] transition-all text-sm"
                  />
                </div>
              </div>

              {/* Password confirmation */}
              <div className="md:col-span-2 border-t border-[#dedee5] pt-4">
                <label className="block text-[#101114] text-sm font-semibold mb-2" htmlFor="password">
                  Confirm Password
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
                    placeholder="Enter current password to save changes"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#dedee5] focus:border-[#7132f5] focus:ring-1 focus:ring-[#7132f5] rounded-[12px] outline-none text-[#101114] placeholder-[#9497a9] transition-all text-sm"
                    required
                  />
                </div>
                {errors.password && (
                  <p className="text-red-600 text-xs mt-1.5 text-left flex items-start gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    {errors.password}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2.5 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all hover:shadow-lg hover:shadow-[#7132f5]/20 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleToggleEdit}
                className="flex items-center gap-1.5 px-5 py-2.5 border border-[#dedee5] bg-white hover:bg-slate-50 text-[#686b82] hover:text-[#101114] rounded-[12px] transition-all font-semibold text-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
