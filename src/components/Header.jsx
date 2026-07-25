import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BRAND_NAME } from '../config';
import { LogIn, UserPlus, LogOut, Wallet, LayoutDashboard, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight, KeyRound, UserCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Successfully logged out');
      navigate('/');
    } catch (e) {
      toast.error('Logout failed');
    }
  };

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/account/deposit', label: 'Deposit', icon: ArrowDownCircle },
    { to: '/account/withdraw', label: 'Withdraw', icon: ArrowUpCircle },
    { to: '/account/fund-transfer', label: 'Fund Transfer', icon: ArrowLeftRight },
    { to: '/account/pin', label: 'Account PIN', icon: KeyRound },
    { to: '/user/profile', label: 'User Profile', icon: UserCircle },
  ];

  return (
    <header className="w-full border-b border-[#dedee5] bg-[#ffffff] sticky top-0 z-30 whisper-shadow">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
          <div className="p-2 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-xl group-hover:bg-[#7132f5]/20 transition-all flex-shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#101114]">
            {BRAND_NAME}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        {isAuthenticated && (
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-[8px] font-semibold text-xs transition-all ${
                      isActive
                        ? 'bg-[#7132f5]/10 text-[#7132f5] border border-[#7132f5]/20'
                        : 'text-[#686b82] hover:text-[#101114] hover:bg-slate-50 border border-transparent'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 bg-[#ffffff] text-[#5741d8] border border-[#5741d8] hover:bg-[#7132f5]/5 font-semibold rounded-[12px] transition-all text-sm"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 px-4 py-2 bg-[#7132f5] hover:bg-[#5b1ecf] text-white font-semibold rounded-[12px] transition-all text-sm hover:shadow-lg hover:shadow-[#7132f5]/20"
              >
                <UserPlus className="w-4 h-4" />
                Create Account
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 border border-red-200 hover:border-red-300 bg-white hover:bg-red-50 text-red-600 hover:text-red-700 font-semibold rounded-[12px] transition-all text-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          )}
        </div>
      </div>

      {/* Mobile Scrollable Sub-bar */}
      {isAuthenticated && (
        <div className="md:hidden border-t border-[#dedee5] bg-[#ffffff] overflow-x-auto py-2.5 px-4 flex gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-semibold text-xs whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-[#7132f5] text-white border-[#7132f5]'
                      : 'bg-white text-[#686b82] border-[#dedee5] hover:text-[#101114]'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5" />
                {link.label}
              </NavLink>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;
