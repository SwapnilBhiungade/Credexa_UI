import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BRAND_NAME } from '../config';
import { Shield, Smartphone, Users, History, Sparkles } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#101114]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Soft background glow */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7132f5]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7132f5]/20 bg-[#7132f5]/5 text-[#7132f5] text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Smart Banking Ecosystem
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight text-[#101114] mb-6 font-display">
              Empower Your Finances with <span className="text-[#7132f5]">{BRAND_NAME}</span>
            </h1>
            <p className="text-[#686b82] text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
              Experience the pinnacle of digital wealth management. Credexa is your secure, intuitive, and all-in-one destination for modern banking.
            </p>
            <div>
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#7132f5] hover:bg-[#5b1ecf] hover:shadow-lg hover:shadow-[#7132f5]/20 text-white font-semibold rounded-[12px] transition-all"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#7132f5] hover:bg-[#5b1ecf] hover:shadow-lg hover:shadow-[#7132f5]/20 text-white font-semibold rounded-[12px] transition-all"
                >
                  Get Started Now
                </Link>
              )}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-[#7132f5]/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
            <img
              src="/assets/dashboard.png"
              alt="Credexa Dashboard Mockup"
              className="w-full rounded-2xl border border-[#dedee5] shadow-xl relative z-10 group-hover:scale-[1.01] transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 border-t border-[#dedee5] bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#101114] mb-4 font-display">
              Engineered for the Future of Banking
            </h2>
            <p className="text-[#686b82]">
              Explore the advanced features that make Credexa the safest and most efficient choice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: 'Secure Transactions',
                desc: 'Protected by AES-256 standard encryption algorithms to secure your hard-earned funds.',
              },
              {
                icon: Smartphone,
                title: 'Easy Fund Management',
                desc: 'A seamless layout crafted for instantaneous deposits, withdrawals, and pin management.',
              },
              {
                icon: Users,
                title: 'Multi-User Support',
                desc: 'Optimized support infrastructure built to scale for individuals, families, and businesses.',
              },
              {
                icon: History,
                title: 'Transaction History',
                desc: 'Exportable, queryable, and comprehensive logs detailing every financial movement.',
              }
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 border border-[#dedee5] bg-white rounded-[12px] flex flex-col items-start hover:border-[#7132f5]/40 transition-all hover:-translate-y-1 duration-300 whisper-shadow"
                >
                  <div className="p-3 rounded-xl mb-5 bg-[#7132f5]/10 text-[#7132f5] border border-[#7132f5]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101114] mb-2 font-display">{feat.title}</h3>
                  <p className="text-[#686b82] text-sm leading-relaxed text-left">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
