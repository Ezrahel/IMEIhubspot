import React from 'react';
import { Shield, Smartphone, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-12 px-6 lg:px-10 bg-surface border-t border-outline-variant/30 mt-auto">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-on-primary fill-on-primary" />
            </div>
            <span className="font-headline-lg text-2xl font-black text-primary tracking-tight">
              IMEIhubspot
            </span>
          </div>
          <p className="font-body-sm text-sm text-secondary leading-relaxed max-w-sm">
            Empowering organizations and individuals with next-generation security infrastructure. Real-time protection for your most valuable hardware assets.
          </p>
          <div className="pt-2 flex items-center gap-3 text-xs text-secondary font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-700 font-bold">Demo Environment Operational</span>
          </div>
        </div>

        {/* Resources */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-on-surface uppercase tracking-wider">Resources</h4>
          <nav className="flex flex-col gap-2 text-sm text-secondary">
            <a href="#api" onClick={(e) => { e.preventDefault(); alert('IMEIhubspot REST & GraphQL API Docs'); }} className="hover:text-primary hover:underline transition-all">API Docs</a>
            <a href="#imei" onClick={(e) => { e.preventDefault(); alert('Global IMEI & Serial Registry Access'); }} className="hover:text-primary hover:underline transition-all">IMEI Database</a>
            <a href="#support" onClick={(e) => { e.preventDefault(); alert('Support & Dispatch Portal'); }} className="hover:text-primary hover:underline transition-all">Support Portal</a>
            <a href="#transfer" onClick={(e) => { e.preventDefault(); alert('Ownership Certificate Transfer Protocol'); }} className="hover:text-primary hover:underline transition-all">Transfer Ownership</a>
          </nav>
        </div>

        {/* Legal */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-on-surface uppercase tracking-wider">Legal & Compliance</h4>
          <nav className="flex flex-col gap-2 text-sm text-secondary">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: End-to-end encrypted telemetry'); }} className="hover:text-primary hover:underline transition-all">Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service & Law Enforcement Integration'); }} className="hover:text-primary hover:underline transition-all">Terms of Service</a>
            <a href="#security" onClick={(e) => { e.preventDefault(); alert('Security Whitepaper: GSMA Blacklisting Standard'); }} className="hover:text-primary hover:underline transition-all">Security Whitepaper</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); alert('Contact: security@imeihubspot.global'); }} className="hover:text-primary hover:underline transition-all">Contact</a>
          </nav>
        </div>

        {/* App Download / Social */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-on-surface uppercase tracking-wider">IMEIhubspot Mobile</h4>
          <p className="text-xs text-secondary">Download our iOS & Android apps for instant proximity alerts and device lock.</p>
          <div className="flex flex-col gap-2 pt-1">
            <button 
              onClick={() => alert('Redirecting to Google Play Store...')}
              className="bg-inverse-surface text-white px-3.5 py-2.5 rounded-xl flex items-center gap-3 hover:bg-black transition-all text-left group"
            >
              <Smartphone className="w-5 h-5 text-primary-fixed-dim" />
              <div>
                <p className="text-[10px] leading-tight text-secondary-fixed-dim">Get it on</p>
                <p className="text-xs font-bold leading-tight">Google Play</p>
              </div>
              <ArrowUpRight className="w-4 h-4 ml-auto opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button 
              onClick={() => alert('Redirecting to Apple App Store...')}
              className="bg-inverse-surface text-white px-3.5 py-2.5 rounded-xl flex items-center gap-3 hover:bg-black transition-all text-left group"
            >
              <Smartphone className="w-5 h-5 text-primary-fixed-dim" />
              <div>
                <p className="text-[10px] leading-tight text-secondary-fixed-dim">Download on the</p>
                <p className="text-xs font-bold leading-tight">App Store</p>
              </div>
              <ArrowUpRight className="w-4 h-4 ml-auto opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-10 pt-6 border-t border-outline-variant/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-secondary">
        <p>
          © {new Date().getFullYear()} IMEIhubspot Global Security. All rights reserved. Product demo — all data shown is
          simulated.
        </p>
        <div className="flex gap-6 font-medium">
          <a href="#twitter" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">Twitter</a>
          <a href="#linkedin" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#instagram" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
};
