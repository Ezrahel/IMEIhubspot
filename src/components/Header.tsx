import React, { useState } from 'react';
import { PageView } from '../types';
import { 
  Shield, 
  Bell, 
  HelpCircle, 
  PlusCircle, 
  ChevronDown,
  Menu,
  X,
  Laptop,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  onOpenAddDevice: () => void;
  activeCaseId: string;
  deviceCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenAddDevice,
  activeCaseId,
  deviceCount,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-surface/85 backdrop-blur-xl border-b border-outline-variant/30 docked full-width top-0 sticky z-50 shadow-sm h-20 transition-all">
      <div className="flex justify-between items-center w-full px-3 sm:px-6 lg:px-10 h-full max-w-[1440px] mx-auto">
        
        {/* Left Brand & Navigation */}
        <div className="flex items-center gap-4 lg:gap-8 min-w-0">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer text-left shrink-0"
            id="brand-logo-btn"
          >
            <div className="w-8 h-8 sm:w-9.5 sm:h-9.5 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20 group-hover:scale-105 transition-transform shrink-0">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-on-primary fill-on-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-base sm:text-xl lg:text-2xl font-extrabold text-primary tracking-tight leading-none group-hover:opacity-90 transition-opacity">
                IMEIhubspot
              </span>
              <span className="hidden sm:block text-[10px] text-secondary font-bold tracking-widest uppercase leading-tight mt-0.5">
                Global Security
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 lg:gap-2 whitespace-nowrap">
            <button
              onClick={() => onNavigate('landing')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                currentView === 'landing'
                  ? 'text-primary font-bold bg-primary/10'
                  : 'text-on-secondary-container hover:text-primary hover:bg-surface-container-high/50'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => onNavigate('devices')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                currentView === 'devices'
                  ? 'text-primary font-bold bg-primary/10'
                  : 'text-on-secondary-container hover:text-primary hover:bg-surface-container-high/50'
              }`}
            >
              Registered Devices
            </button>
            <button
              onClick={() => onNavigate('select-device')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                currentView === 'select-device' || currentView === 'incident-details'
                  ? 'text-primary font-bold bg-primary/10'
                  : 'text-on-secondary-container hover:text-primary hover:bg-surface-container-high/50'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-primary" />
              Initiate Recovery
            </button>
            <button
              onClick={() => onNavigate('active-case')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                currentView === 'active-case'
                  ? 'text-primary font-bold bg-primary/10'
                  : 'text-on-secondary-container hover:text-primary hover:bg-surface-container-high/50'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Case Timeline
            </button>
          </nav>
        </div>

        {/* Right Action Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3.5 whitespace-nowrap shrink-0">
          
          {/* Quick Action button */}
          <button
            onClick={onOpenAddDevice}
            className="flex items-center justify-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-2 rounded-xl transition-all border border-outline-variant/30 active:scale-95 whitespace-nowrap cursor-pointer shrink-0"
            id="register-device-btn"
            aria-label="Add Device"
          >
            <PlusCircle className="w-4 h-4 text-primary shrink-0" />
            <span className="hidden sm:inline">Add Device</span>
          </button>

          {/* Recovery CTA Header Button */}
          <button
            onClick={() => onNavigate('select-device')}
            className="bg-primary text-on-primary text-xs sm:text-sm font-bold px-2.5 sm:px-4 py-2 rounded-xl shadow-md shadow-primary/20 hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
            id="report-theft-header-btn"
            aria-label="Report Theft"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Report Theft</span>
          </button>

          {/* Notifications bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifs(!showNotifs)}
              className="p-2 text-secondary hover:bg-surface-container-high/60 rounded-full transition-all relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-surface"></span>
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl p-4 z-50 ambient-shadow">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-outline-variant/20">
                  <span className="font-bold text-sm text-on-surface">Notifications</span>
                  <span className="text-xs text-primary font-semibold">2 new</span>
                </div>
                <div className="space-y-3">
                  <div className="p-2.5 bg-primary/5 rounded-xl text-xs flex gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0"></span>
                    <div>
                      <p className="font-bold text-on-surface">Encrypted Lead Detected</p>
                      <p className="text-secondary mt-0.5">Beacon pinged near Shoreditch, London. Signal strength 94%.</p>
                      <span className="text-[10px] text-secondary/70">12 min ago</span>
                    </div>
                  </div>
                  <div className="p-2.5 bg-surface-container-low rounded-xl text-xs flex gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0"></span>
                    <div>
                      <p className="font-bold text-on-surface">MacBook Pro Sync Confirmed</p>
                      <p className="text-secondary mt-0.5">Device passport verified on global registry.</p>
                      <span className="text-[10px] text-secondary/70">2 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User profile avatar */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-highest flex items-center justify-center border-2 border-primary/30 overflow-hidden shadow-sm hover:ring-2 hover:ring-primary/40 transition-all cursor-pointer"
            >
              <img
                src="/img/avatar-user.jpg"
                alt="Profile Avatar"
                className="w-full h-full object-cover"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl p-3 z-50 ambient-shadow">
                <div className="px-3 py-2 border-b border-outline-variant/20 mb-1">
                  <p className="font-bold text-sm text-on-surface">Ademola Olushola</p>
                  <p className="text-xs text-secondary">Ademolaolushola024@gmail.com</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full">
                    Enterprise Admin • Premium Tier
                  </span>
                </div>
                <div className="space-y-1">
                  <button 
                    onClick={() => { onNavigate('devices'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 text-xs text-on-surface hover:bg-surface-container-high/50 rounded-lg font-medium transition-colors"
                  >
                    Manage Devices ({deviceCount} Active)
                  </button>
                  <button 
                    onClick={() => { onNavigate('active-case'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 text-xs text-on-surface hover:bg-surface-container-high/50 rounded-lg font-medium transition-colors"
                  >
                    Active Case ({activeCaseId})
                  </button>
                  <button 
                    onClick={() => setShowProfileMenu(false)}
                    className="w-full text-left px-3 py-2 text-xs text-secondary hover:bg-surface-container-high/50 rounded-lg transition-colors"
                  >
                    Security Settings
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-secondary hover:bg-surface-container-high rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-outline-variant/30 px-6 py-4 space-y-3 animate-in slide-in-from-top-2">
          <button
            onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 text-sm font-semibold text-on-surface hover:text-primary"
          >
            Overview & Features
          </button>
          <button
            onClick={() => { onNavigate('devices'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 text-sm font-semibold text-on-surface hover:text-primary"
          >
            Registered Devices
          </button>
          <button
            onClick={() => { onNavigate('select-device'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 text-sm font-semibold text-primary"
          >
            Initiate Recovery (Theft Report)
          </button>
          <button
            onClick={() => { onNavigate('active-case'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 text-sm font-semibold text-on-surface hover:text-primary"
          >
            Active Case Investigation
          </button>
        </div>
      )}
    </header>
  );
};
