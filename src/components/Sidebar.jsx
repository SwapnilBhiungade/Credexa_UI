import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BRAND_NAME } from '../config';
import { toast } from 'react-toastify';
import {
  LayoutDashboard,
  ArrowDownCircle,
  ArrowUpCircle,
  ArrowLeftRight,
  KeyRound,
  UserCircle,
  History,
  ChevronLeft,
  ChevronRight,
  Wallet,
  LogOut
} from 'lucide-react';

const Sidebar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isAuthenticated) return null;

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Successfully logged out');
      navigate('/');
    } catch (e) {
      toast.error('Logout failed');
    }
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/account/deposit', label: 'Deposit', icon: ArrowDownCircle },
    { to: '/account/withdraw', label: 'Withdraw', icon: ArrowUpCircle },
    { to: '/account/fund-transfer', label: 'Fund Transfer', icon: ArrowLeftRight },
    { to: '/account/pin', label: 'Account PIN', icon: KeyRound },
    { to: '/account/transaction-history', label: 'Transaction History', icon: History },
  ];

  return (
    <aside
      className={`h-screen sticky top-0 bg-[#ffffff] border-r border-[#dedee5] transition-all duration-300 flex flex-col z-40 whisper-shadow ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#dedee5]">
        <Link to="/" className="flex items-center gap-2.5 group focus:outline-none overflow-hidden">
          <div className="p-2 bg-[#7132f5]/10 text-[#7132f5] rounded-xl group-hover:bg-[#7132f5]/20 transition-all flex-shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          {isOpen && (
            <span className="text-lg font-bold tracking-tight text-[#101114] whitespace-nowrap">
              {BRAND_NAME}
            </span>
          )}
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex p-1.5 border border-[#dedee5] hover:border-[#9497a9] hover:bg-slate-50 rounded-lg text-[#686b82] hover:text-[#101114] transition-all"
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Main navigation links */}
      <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-[12px] font-semibold transition-all text-sm group ${
                  isActive
                    ? 'bg-[#7132f5] text-white shadow-lg shadow-[#7132f5]/20'
                    : 'text-[#686b82] hover:text-[#101114] hover:bg-slate-50'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="whitespace-nowrap transition-opacity">{link.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom navigation: Profile & Logout */}
      <div className="p-3 border-t border-[#dedee5] space-y-1.5">
        {/* User Profile */}
        <NavLink
          to="/user/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-3 rounded-[12px] font-semibold transition-all text-sm group ${
              isActive
                ? 'bg-[#7132f5] text-white shadow-lg shadow-[#7132f5]/20'
                : 'text-[#686b82] hover:text-[#101114] hover:bg-slate-50'
            }`
          }
        >
          <UserCircle className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span className="whitespace-nowrap transition-opacity">User Profile</span>}
        </NavLink>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-3 rounded-[12px] font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 transition-all text-sm text-left group focus:outline-none cursor-pointer"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span className="whitespace-nowrap transition-opacity">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
