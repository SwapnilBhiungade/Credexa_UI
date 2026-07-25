import React, { useState, useEffect } from 'react';
import authService from '../services/authService';
import { Phone, Mail, MapPin, User } from 'lucide-react';

const UserProfileCard = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    authService.getUserDetails()
      .then((res) => setProfile(res.data))
      .catch((err) => console.error('Error fetching user profile:', err));
  }, []);

  return (
    <div className="w-full bg-white border border-[#dedee5] rounded-[12px] p-6 shadow-sm whisper-shadow h-full flex flex-col justify-between text-left relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#7132f5]/5 rounded-full blur-xl"></div>
      
      <div>
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-xl">
            <User className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#686b82] font-semibold uppercase tracking-wider">Welcome back,</p>
            <h3 className="text-xl font-bold text-[#101114] mt-0.5 font-display">{profile?.name || 'Loading...'}</h3>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#686b82]" />
            <div>
              <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Phone Number</p>
              <p className="text-sm font-semibold text-[#101114] mt-0.5">{profile?.phoneNumber || '-'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#686b82]" />
            <div>
              <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Email Address</p>
              <p className="text-sm font-semibold text-[#101114] mt-0.5">{profile?.email || '-'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#686b82]" />
            <div>
              <p className="text-[10px] text-[#686b82] font-semibold uppercase tracking-wider">Location / Address</p>
              <p className="text-sm font-semibold text-[#101114] mt-0.5">{profile?.address || '-'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
