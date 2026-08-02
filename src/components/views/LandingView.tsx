import React, { useState } from 'react';
import { PageView, ImeiLookupResult } from '../../types';
import { MOCK_IMEI_DATABASE } from '../../data/mockData';
import { lookupImei } from '../../utils/imei';
import { 
  ShieldCheck, 
  Search, 
  Fingerprint, 
  CheckCircle2, 
  AlertOctagon, 
  BadgeCheck, 
  BellRing, 
  Wrench, 
  Building2, 
  ShieldAlert, 
  Landmark, 
  ArrowRight,
  Check,
  Sparkles
} from 'lucide-react';

interface LandingViewProps {
  onNavigate: (view: PageView) => void;
  onSelectPlan?: (planName: string) => void;
  activeCaseId: string;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate, onSelectPlan, activeCaseId }) => {
  const [imeiInput, setImeiInput] = useState('');
  const [searchResult, setSearchResult] = useState<ImeiLookupResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleImeiSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = imeiInput.trim();
    if (!query) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchResult(lookupImei(query, MOCK_IMEI_DATABASE));
    }, 400);
  };

  return (
    <div className="space-y-16 pb-12">

      {/* Demo Notice */}
      <div className="w-full bg-amber-100/80 border-b border-amber-300/60 px-4 py-2.5 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-amber-900">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Product Demo — registry data and recovery telemetry are simulated for demonstration purposes.
        </span>
      </div>
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-8 lg:pt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>NIGERIA'S FIRST UNIFIED DEVICE REGISTRY</span>
            </div>

            <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface leading-tight tracking-tight">
              Make Device Theft <span className="text-primary italic font-black">Unprofitable.</span>
            </h1>

            <p className="font-body-lg text-base sm:text-lg text-secondary max-w-xl leading-relaxed">
              We bridge the gap between owners, law enforcement, and technicians to end the cycle of stolen device resales with instant global IMEI blacklisting.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 items-center">
              <button
                onClick={() => onNavigate('select-device')}
                className="btn-primary-glow shimmer-effect bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-primary-container flex items-center gap-3 cursor-pointer group"
                id="hero-protect-btn"
              >
                <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Protect Your Device</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#verify-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('verify-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-secondary-glass bg-white/80 border border-outline-variant/60 text-on-surface px-7 py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-surface-container-high hover:border-primary/40 transition-all flex items-center gap-2.5 group cursor-pointer"
              >
                <Search className="w-4.5 h-4.5 text-primary group-hover:scale-110 transition-transform" />
                <span>Verify a Device</span>
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4 text-xs text-secondary border-t border-outline-variant/20">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Police Interceptor Sync</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>GSMA Registry Compliant</span>
              </div>
            </div>
          </div>

          {/* Futuristic 3D Device Image Showcase */}
          <div className="relative h-72 sm:h-96 lg:h-[540px] flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px] transform scale-125 animate-pulse"></div>
            <div className="relative z-20 w-full max-w-sm aspect-[3/4] glass-card rounded-[32px] overflow-hidden p-2 group transition-all duration-500 hover:rotate-1 hover:scale-[1.02] shadow-2xl">
              <img
                src="/img/hero-device.jpg"
                alt="Futuristic Encrypted Smartphone Shield"
                className="w-full h-full object-cover rounded-[26px] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity p-6 text-center">
                <ShieldCheck className="w-16 h-16 text-white mb-2 drop-shadow-md" />
                <p className="text-white font-bold text-lg">IMEIhubspot OS Shield Active</p>
                <p className="text-white/80 text-xs">Real-time hardware beacon monitoring</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics Bar */}
      <section className="bg-surface-container py-10 border-y border-outline-variant/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              <div className="font-display-lg text-4xl sm:text-5xl font-extrabold text-primary mb-1">500k+</div>
              <div className="font-label-md text-xs sm:text-sm text-secondary uppercase tracking-widest font-bold">Devices Protected</div>
            </div>
            <div className="p-4 border-t md:border-t-0 md:border-x border-outline-variant/30">
              <div className="font-display-lg text-4xl sm:text-5xl font-extrabold text-primary mb-1">24/7</div>
              <div className="font-label-md text-xs sm:text-sm text-secondary uppercase tracking-widest font-bold">Police Integration</div>
            </div>
            <div className="p-4 border-t md:border-t-0 border-outline-variant/30">
              <div className="font-display-lg text-4xl sm:text-5xl font-extrabold text-primary mb-1">98%</div>
              <div className="font-label-md text-xs sm:text-sm text-secondary uppercase tracking-widest font-bold">Recovery Lead Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace IMEI Verification Demo */}
      <section id="verify-section" className="py-12 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          
          <div className="mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full text-xs font-bold text-secondary">
              <Fingerprint className="w-4 h-4 text-primary" />
              <span>INSTANT IMEI VALIDATION</span>
            </div>
            <h2 className="font-headline-lg text-3xl sm:text-4xl font-bold text-on-surface">Verify Before You Buy</h2>
            <p className="text-secondary text-sm sm:text-base max-w-xl mx-auto">
              Test any IMEI or serial number against the national registry and law enforcement blacklist. Try typing <code className="bg-surface-container-low px-1.5 py-0.5 rounded text-primary font-bold font-mono">8829-1029-XXXX</code> or <code className="bg-surface-container-low px-1.5 py-0.5 rounded text-primary font-bold font-mono">1203-9921-XXXX</code>.
            </p>
          </div>

          <form onSubmit={handleImeiSearch} className="relative max-w-2xl mx-auto">
            <div className="glass-card rounded-2xl p-2 flex items-center shadow-xl border border-primary/20 bg-white/95 transition-all focus-within:ring-2 focus-within:ring-primary/30">
              <Fingerprint className="w-6 h-6 text-primary ml-3 shrink-0" />
              <input
                type="text"
                value={imeiInput}
                onChange={(e) => setImeiInput(e.target.value)}
                placeholder="Enter IMEI or Serial Number (e.g. 8829-1029-XXXX)..."
                className="flex-grow border-none focus:outline-none bg-transparent px-3 py-3 text-base sm:text-lg font-medium text-on-surface placeholder:text-secondary/60"
                id="imei-input-field"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="btn-primary-glow shimmer-effect bg-primary text-on-primary px-7 py-3.5 rounded-xl font-bold flex items-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer group"
                id="imei-search-btn"
              >
                {isSearching ? (
                  <span className="animate-spin text-sm">↻</span>
                ) : (
                  <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                )}
                <span className="hidden sm:inline">Verify IMEI</span>
              </button>
            </div>
          </form>

          {/* Quick preset buttons for instant test */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-5 text-xs text-secondary">
            <span className="font-semibold text-secondary/80 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Quick Test Presets:</span>
            </span>
            <button
              type="button"
              onClick={() => { setImeiInput('8829-1029-XXXX'); handleImeiSearch(); }}
              className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 active:scale-95 rounded-xl font-mono text-xs font-bold border border-rose-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              <span>8829-1029-XXXX (Flagged Stolen)</span>
            </button>
            <button
              type="button"
              onClick={() => { setImeiInput('1203-9921-XXXX'); handleImeiSearch(); }}
              className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 active:scale-95 rounded-xl font-mono text-xs font-bold border border-emerald-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>1203-9921-XXXX (Verified Clean)</span>
            </button>
          </div>

          {/* Search Result Display */}
          {searchResult && (
            <div className="mt-8 transform transition-all duration-500 animate-in fade-in slide-in-from-bottom-2">
              {searchResult.status === 'safe' && (
                <div className="glass-card rounded-2xl p-6 border-2 border-emerald-500 status-aura bg-emerald-50/70 text-left max-w-2xl mx-auto">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-bold text-xl text-emerald-900">SAFE TO PURCHASE</div>
                      <p className="font-semibold text-sm text-emerald-800">{searchResult.device}</p>
                      <p className="text-xs text-emerald-700 leading-relaxed">{searchResult.notes}</p>
                      <div className="pt-2 flex items-center gap-4 text-[11px] font-mono text-emerald-800">
                        <span>Owner: {searchResult.owner}</span>
                        <span>Status: Verified Clean</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {(searchResult.status === 'stolen' || searchResult.status === 'blacklisted') && (
                <div className="glass-card rounded-2xl p-6 border-2 border-rose-500 bg-rose-50/80 text-left max-w-2xl mx-auto shadow-lg shadow-rose-500/10">
                  <div className="flex items-start gap-4">
                    <AlertOctagon className="w-10 h-10 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-bold text-xl text-rose-900 flex items-center gap-2">
                        <span>FLAGGED STOLEN - DO NOT BUY</span>
                        <span className="bg-rose-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">HIGH PRIORITY</span>
                      </div>
                      <p className="font-semibold text-sm text-rose-800">{searchResult.device}</p>
                      <p className="text-xs text-rose-700 leading-relaxed">{searchResult.notes}</p>
                      <div className="pt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => onNavigate('active-case')}
                          className="bg-rose-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-rose-700 transition-colors flex items-center gap-1.5"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          View Active Investigation {activeCaseId}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {searchResult.status === 'not_found' && (
                <div className="glass-card rounded-2xl p-6 border border-outline-variant/40 bg-surface-container-low text-left max-w-2xl mx-auto">
                  <p className="text-sm text-secondary">{searchResult.notes}</p>
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* Features Grid (Glassmorphism) */}
      <section className="py-16 bg-surface-container-low relative overflow-hidden rounded-3xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-xl space-y-2">
              <h2 className="font-headline-lg text-3xl sm:text-4xl font-bold text-on-surface">The IMEIhubspot Ecosystem</h2>
              <p className="text-secondary text-sm sm:text-base">Comprehensive protection for individuals, enterprise fleets, and certified repair networks.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="glass-card p-6 rounded-[24px] transition-all hover:-translate-y-2 hover:shadow-xl group bg-white/80">
              <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <BadgeCheck className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-on-surface mb-2">Device Passport</h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                A tamper-proof digital certificate of ownership that follows your device through every hand it passes.
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass-card p-6 rounded-[24px] transition-all hover:-translate-y-2 hover:shadow-xl group bg-white/80">
              <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <BellRing className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-on-surface mb-2">One-Click Reporting</h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Instant integration with police databases ensures your stolen device is flagged globally within seconds.
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass-card p-6 rounded-[24px] transition-all hover:-translate-y-2 hover:shadow-xl group bg-white/80">
              <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <Wrench className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-on-surface mb-2">Repair Shield</h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Authorized technicians scan every device before service, shutting down black-market repair shops.
              </p>
            </div>

            {/* Card 4 */}
            <div className="glass-card p-6 rounded-[24px] transition-all hover:-translate-y-2 hover:shadow-xl group bg-white/80">
              <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-on-surface mb-2">Fleet Management</h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Enterprise-grade dashboard to monitor, encrypt, and secure thousands of corporate mobile assets.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why IMEIhubspot - Killing the Incentive */}
      <section className="py-16 bg-inverse-surface text-surface rounded-3xl overflow-hidden px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/20 rounded-full blur-[80px]"></div>
            <img
              src="/img/technician-scan.jpg"
              alt="Technician scanning hardware in IMEIhubspot verified workstation"
              className="rounded-[32px] relative z-10 shadow-2xl border border-white/10 w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-4 glass-card p-4 rounded-2xl text-on-surface bg-white/95 max-w-xs z-20 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full animate-ping"></div>
                <span className="font-bold text-xs text-on-surface">Network Alert Active</span>
              </div>
              <p className="text-xs text-secondary mt-1">Stolen laptop flagged at repair station in Lagos Island.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display-lg text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-fixed-dim leading-tight">
                Killing the Incentive.
              </h2>
              <p className="text-secondary-fixed-dim text-sm sm:text-base">
                When a device is blacklisted globally, it cannot be activated, resold, or serviced.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-primary/20 text-primary-fixed rounded-xl shrink-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-1">Devaluing Stolen Goods</h4>
                  <p className="text-secondary-fixed-dim text-xs sm:text-sm leading-relaxed">
                    Once blacklisted, stolen devices become unusable bricks to thieves, stripping away all financial motivation for crime.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-primary/20 text-primary-fixed rounded-xl shrink-0">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-1">Legal Integrity & Claims</h4>
                  <p className="text-secondary-fixed-dim text-xs sm:text-sm leading-relaxed">
                    Legally binding digital proof of ownership accelerates police recovery protocols and insurance reimbursement.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Protection Plans & Pricing */}
      <section className="py-12 bg-surface">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          
          <div className="text-center mb-12 space-y-2">
            <h2 className="font-headline-lg text-3xl sm:text-4xl font-bold text-on-surface">Protection Plans</h2>
            <p className="text-secondary text-sm sm:text-base">Transparent pricing for every level of personal and corporate security.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Individual */}
            <div className="glass-card p-8 rounded-[32px] flex flex-col bg-white">
              <h3 className="font-bold text-xl text-on-surface mb-2">Individual</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display-lg text-4xl font-extrabold text-on-surface">₦500</span>
                <span className="text-secondary text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow text-xs sm:text-sm text-secondary">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> 1 Registered Device</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> One-Click Theft Reporting</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Basic Recovery Support</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Digital Ownership Passport</li>
              </ul>
              <button
                onClick={() => {
                  if (onSelectPlan) onSelectPlan('Individual');
                  onNavigate('select-device');
                }}
                className="w-full py-3.5 border border-outline-variant/60 rounded-xl font-bold hover:bg-surface-container hover:border-primary/50 transition-all text-sm cursor-pointer active:scale-98"
              >
                Get Started
              </button>
            </div>

            {/* Pro (Recommended) */}
            <div className="glass-card p-8 rounded-[32px] flex flex-col border-2 border-primary relative bg-white shadow-xl hover:shadow-2xl transition-all">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                RECOMMENDED
              </div>
              <h3 className="font-bold text-xl text-on-surface mb-2">Pro</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display-lg text-4xl font-extrabold text-on-surface">₦1,500</span>
                <span className="text-secondary text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow text-xs sm:text-sm text-secondary">
                <li className="flex items-center gap-2 font-bold text-on-surface"><Check className="w-4 h-4 text-primary shrink-0" /> Up to 5 Devices</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Priority Field Recovery</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Automated Insurance Bridge</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Repair Shop Verification Shield</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary shrink-0" /> Live Mesh Network Pings</li>
              </ul>
              <button
                onClick={() => {
                  if (onSelectPlan) onSelectPlan('Pro');
                  onNavigate('select-device');
                }}
                className="btn-primary-glow shimmer-effect w-full py-3.5 bg-primary text-on-primary font-bold rounded-xl hover:bg-primary-container flex items-center justify-center gap-2 text-sm cursor-pointer group"
              >
                <span>Select Pro Plan</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-8 rounded-[32px] flex flex-col bg-white">
              <h3 className="font-bold text-xl text-on-surface mb-2">Enterprise</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display-lg text-4xl font-extrabold text-on-surface">Custom</span>
              </div>
              <p className="text-secondary text-xs sm:text-sm mb-8">
                Scalable security solutions for corporations, institutions, transport fleets, and government agencies.
              </p>
              <button
                onClick={() => alert('IMEIhubspot Enterprise Sales Hotline: enterprise@imeihubspot.global')}
                className="w-full py-3.5 border border-outline-variant/60 rounded-xl font-bold hover:bg-surface-container hover:border-primary/50 transition-all text-sm mt-auto cursor-pointer active:scale-98"
              >
                Contact Enterprise Sales
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="py-12 bg-gradient-to-r from-primary/10 via-surface-container-high to-primary/5 rounded-3xl border border-primary/20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h3 className="font-display-lg text-2xl sm:text-3xl font-extrabold text-on-surface">
              Ready to Secure Your Mobile Fleet?
            </h3>
            <p className="text-secondary text-xs sm:text-sm">
              Register your phone, laptop, or corporate assets in less than 2 minutes and block unauthorized resale.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('select-device')}
              className="btn-primary-glow shimmer-effect bg-primary text-on-primary px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-primary-container flex items-center gap-2 cursor-pointer group"
            >
              <ShieldCheck className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
              <span>Register First Device</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                const verifySec = document.getElementById('verify-section');
                verifySec?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary-glass bg-white text-on-surface border border-outline-variant/40 px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-surface-container-high flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-primary" />
              <span>Verify IMEI Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Partner Logos Marquee */}
      <section className="py-8 border-t border-outline-variant/30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-secondary/60 mb-6">
            INTEGRATED WITH TRUSTED LAW ENFORCEMENT & INSURANCE NETWORKS
          </p>
          <div className="flex flex-wrap justify-center sm:justify-between items-center gap-6 text-sm sm:text-lg font-extrabold text-secondary/70 uppercase">
            <span>POLICE FORCE</span>
            <span>NATIONAL INTEL (NIA)</span>
            <span>TECH REPAIR ASSOC</span>
            <span>AXA MANSARD</span>
            <span>SLOT SECURITY</span>
          </div>
        </div>
      </section>

    </div>
  );
};
