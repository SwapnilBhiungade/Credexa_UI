import React from 'react';
import { BRAND_NAME } from '../config';
import { GitBranch, Mail, ShieldAlert, Cpu } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#dedee5] bg-[#ffffff] px-6 py-8 mt-auto relative z-10 whisper-shadow">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-left">
        {/* Info */}
        <div className="space-y-2 max-w-md">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-[#7132f5]/10 border border-[#7132f5]/20 text-[#7132f5] rounded-lg">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-bold text-[#101114] text-sm tracking-tight">{BRAND_NAME} Digital Ecosystem</span>
          </div>
          <p className="text-xs text-[#686b82] leading-relaxed">
            Credexa is a secure, state-of-the-art retail banking platform. Engineered with AES-256 standard encryption keys, multi-channel transactional PIN verifications, and real-time ledger auditing.
          </p>
        </div>

        {/* Links & Meta */}
        <div className="flex flex-wrap items-center gap-y-4 gap-x-6 text-xs text-[#686b82] font-semibold">
          <span className="text-[#9497a9] font-medium">v1.2.0-stable</span>
          
          <a
            href="mailto:support@credexa.com"
            className="flex items-center gap-1.5 hover:text-[#7132f5] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Support
          </a>

          <a
            href="https://github.com/abhi9720/BankingPortal-UI"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-[#7132f5] transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5" />
            UI Repo ⭐
          </a>

          <a
            href="https://github.com/abhi9720/BankingPortal-API"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-[#7132f5] transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5" />
            API Repo ⭐
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-[#dedee5] mt-6 pt-4 flex items-center justify-between text-[10px] text-[#686b82]">
        <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
        <p className="flex items-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5 text-[#7132f5]" />
          Secured by TLS & HMAC-SHA256
        </p>
      </div>
    </footer>
  );
};

export default Footer;
