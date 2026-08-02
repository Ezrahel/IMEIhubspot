import React from 'react';
import { PageView } from '../types';
import { 
  Shield, 
  LayoutDashboard, 
  Smartphone, 
  AlertTriangle, 
  Store, 
  Settings, 
  HelpCircle,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  activeCaseCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  activeCaseCount = 1,
}) => {
  return (
    <aside className="hidden lg:flex flex-col gap-2 p-5 h-[calc(100vh-80px)] w-72 left-0 top-20 sticky bg-surface-container-low/50 backdrop-blur-lg border-r border-outline-variant/20 z-40 shrink-0">
      
      {/* Fleet Organization Badge */}
      <div className="flex items-center gap-3 mb-6 px-1 pt-1">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
          <Shield className="w-5 h-5 text-on-primary fill-on-primary" />
        </div>
        <div>
          <p className="font-bold text-sm text-on-surface">Enterprise Fleet</p>
          <p className="text-[11px] text-secondary font-semibold tracking-wider uppercase">
            PREMIUM TIER
          </p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 flex flex-col gap-1.5">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-200 text-left font-medium text-sm ${
            currentView === 'dashboard'
              ? 'bg-primary-container text-on-primary-container font-bold shadow-sm'
              : 'text-secondary hover:bg-surface-container-high/50 hover:translate-x-1'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate('devices')}
          className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-200 text-left font-medium text-sm ${
            currentView === 'devices'
              ? 'bg-primary-container text-on-primary-container font-bold shadow-sm'
              : 'text-secondary hover:bg-surface-container-high/50 hover:translate-x-1'
          }`}
        >
          <Smartphone className="w-5 h-5" />
          <span>Devices</span>
          <span className="ml-auto bg-surface-container-high text-secondary text-xs px-2 py-0.5 rounded-full font-bold">
            4
          </span>
        </button>

        <button
          onClick={() => onNavigate('select-device')}
          className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-200 text-left font-medium text-sm ${
            currentView === 'select-device' || currentView === 'incident-details' || currentView === 'active-case'
              ? 'bg-primary-container text-on-primary-container font-bold shadow-sm'
              : 'text-secondary hover:bg-surface-container-high/50 hover:translate-x-1'
          }`}
        >
          <AlertTriangle className="w-5 h-5 text-primary" />
          <span>Theft Reports</span>
          {activeCaseCount > 0 && (
            <span className="ml-auto bg-primary text-on-primary text-[10px] px-2 py-0.5 rounded-full font-extrabold animate-pulse">
              ACTIVE
            </span>
          )}
        </button>

        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-secondary hover:bg-surface-container-high/50 hover:translate-x-1 transition-all duration-200 text-left font-medium text-sm"
        >
          <Store className="w-5 h-5" />
          <span>Marketplace</span>
        </button>

        <button
          onClick={() => alert('IMEIhubspot Settings: Encryption Keys & API Webhooks initialized.')}
          className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-secondary hover:bg-surface-container-high/50 hover:translate-x-1 transition-all duration-200 text-left font-medium text-sm"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </nav>

      {/* Footer Support & Upgrade CTA */}
      <div className="pt-4 border-t border-outline-variant/20 flex flex-col gap-2.5">
        <a
          href="#support"
          onClick={(e) => { e.preventDefault(); alert('IMEIhubspot 24/7 Security Operations Support: 0800-IMEIHUBSPOT'); }}
          className="flex items-center gap-3 px-3.5 py-2.5 text-secondary hover:bg-surface-container-high/50 rounded-xl transition-transform duration-200 text-sm font-medium"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Help Center</span>
        </a>

        <button
          onClick={() => alert('Protection Tier Upgrade: You are currently on IMEIhubspot Enterprise Premium.')}
          className="w-full bg-primary/10 text-primary font-bold py-3 px-3 rounded-xl hover:bg-primary/20 transition-all active:scale-[0.98] text-sm flex items-center justify-center gap-2 border border-primary/20"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Upgrade Protection</span>
        </button>
      </div>
    </aside>
  );
};
