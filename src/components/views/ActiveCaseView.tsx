import React, { useState } from 'react';
import { PageView, IncidentReport, TimelineItem, ChatMessage } from '../../types';
import { 
  Shield, 
  ShieldAlert, 
  MapPin, 
  Send, 
  Download, 
  Radio, 
  CheckCircle2, 
  Clock, 
  Lock, 
  Building, 
  ExternalLink,
  Smartphone,
  Sparkles,
  MessageSquare,
  FileCheck,
  AlertTriangle,
  RefreshCw,
  Eye,
  Layers,
  Zap
} from 'lucide-react';

interface ActiveCaseViewProps {
  currentCase: IncidentReport;
  timeline: TimelineItem[];
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onNavigate: (view: PageView) => void;
  onOpenPdfModal: () => void;
}

export const ActiveCaseView: React.FC<ActiveCaseViewProps> = ({
  currentCase,
  timeline,
  chatMessages,
  onSendMessage,
  onNavigate,
  onOpenPdfModal,
}) => {
  const [inputText, setInputText] = useState('');
  const [mapMode, setMapMode] = useState<'streets' | 'satellite'>('streets');
  const [isRefreshingSignal, setIsRefreshingSignal] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleRefreshRadar = () => {
    setIsRefreshingSignal(true);
    setTimeout(() => setIsRefreshingSignal(false), 800);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      
      {/* Case Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-container-low p-6 rounded-[28px] border border-outline-variant/30">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
              CASE FILE {currentCase.caseId}
            </span>
            <span className="bg-primary text-on-primary text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
              {currentCase.priority}
            </span>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              INVESTIGATION ACTIVE
            </span>
          </div>
          <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">
            {currentCase.deviceName}
          </h1>
          <p className="text-xs sm:text-sm text-secondary font-mono mt-0.5">
            IMEI: {currentCase.deviceImei} • Reported: {currentCase.date} @ {currentCase.time} UTC
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenPdfModal}
            className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all border border-outline-variant/30 flex items-center gap-2 active:scale-95"
            id="export-pdf-report-btn"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Export Police Dossier (PDF)</span>
          </button>

          <a
            href="#chat-section"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-primary text-on-primary font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm hover:bg-primary-container shadow-md shadow-primary/20 transition-all flex items-center gap-2 active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message Investigator</span>
          </a>
        </div>
      </div>

      {/* Top 4 Asymmetric Data Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1 */}
        <div className="glass-card p-5 rounded-[24px] bg-white space-y-2 border border-outline-variant/30">
          <div className="flex justify-between items-center text-xs text-secondary font-semibold">
            <span>Device Lockdown</span>
            <Lock className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700">100% SECURE</div>
          <p className="text-[11px] text-secondary">Remote wipe command queued & bootloader encrypted.</p>
        </div>

        {/* Card 2 */}
        <div className="glass-card p-5 rounded-[24px] bg-white space-y-2 border border-outline-variant/30">
          <div className="flex justify-between items-center text-xs text-secondary font-semibold">
            <span>Network Nodes</span>
            <Radio className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-bold text-on-surface">1,248 Units</div>
          <p className="text-[11px] text-secondary">Certified repair centers listening on mesh beacon.</p>
        </div>

        {/* Card 3 */}
        <div className="glass-card p-5 rounded-[24px] bg-white space-y-2 border border-outline-variant/30">
          <div className="flex justify-between items-center text-xs text-secondary font-semibold">
            <span>Insurance Claim</span>
            <FileCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl font-bold text-blue-800">AXA-8819 ACTIVE</div>
          <p className="text-[11px] text-secondary">Digital dossier transmitted for expedited payout.</p>
        </div>

        {/* Card 4 */}
        <div className="glass-card p-5 rounded-[24px] bg-white space-y-2 border border-outline-variant/30">
          <div className="flex justify-between items-center text-xs text-secondary font-semibold">
            <span>Recovery Probability</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-primary">84% CONFIDENCE</div>
          <p className="text-[11px] text-secondary">High signal triangulation density in Shoreditch E1.</p>
        </div>

      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Timeline (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-[28px] p-6 space-y-6 bg-white border border-outline-variant/30">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <div>
                <h2 className="font-headline-md text-xl font-bold text-on-surface">Investigation Timeline</h2>
                <p className="text-xs text-secondary">Real-time milestones logged by law enforcement.</p>
              </div>
              
              <button
                onClick={handleRefreshRadar}
                className="p-2 bg-surface-container-high rounded-xl text-secondary hover:text-primary transition-colors"
                title="Refresh Signal Feeds"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshingSignal ? 'animate-spin text-primary' : ''}`} />
              </button>
            </div>

            {/* Timeline Vertical Track */}
            <div className="space-y-6 relative pl-2">
              {timeline.map((item, idx) => (
                <div key={item.id} className="relative pl-8 timeline-item group">
                  
                  {/* Icon Circle */}
                  <div className={`absolute left-0 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    item.status === 'completed'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : item.status === 'active'
                      ? 'bg-primary text-on-primary ring-4 ring-primary/20 animate-pulse'
                      : 'bg-surface-container-high text-secondary border border-outline-variant/50'
                  }`}>
                    {item.status === 'completed' ? '✓' : idx + 1}
                  </div>

                  {/* Connecting Line */}
                  {idx < timeline.length - 1 && (
                    <div className="absolute left-3 top-6 bottom-0 w-[2px] bg-outline-variant/40 -mb-6"></div>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-on-surface min-w-0">{item.title}</span>
                      <span className="text-[10px] font-mono text-secondary shrink-0">{item.timestamp}</span>
                    </div>
                    
                    <p className="text-xs text-secondary leading-relaxed">{item.description}</p>

                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="bg-primary/10 text-primary font-mono font-bold text-[10px] px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Geospatial Map + Investigator Messenger (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Geospatial Map Visualizer */}
          <div className="glass-card rounded-[28px] p-6 space-y-4 bg-white border border-outline-variant/30">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-bold text-base text-on-surface">Geospatial Intelligence Map</span>
              </div>
              
              <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30 text-xs">
                <button
                  onClick={() => setMapMode('streets')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                    mapMode === 'streets' ? 'bg-primary text-on-primary' : 'text-secondary hover:text-on-surface'
                  }`}
                >
                  Streets
                </button>
                <button
                  onClick={() => setMapMode('satellite')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                    mapMode === 'satellite' ? 'bg-primary text-on-primary' : 'text-secondary hover:text-on-surface'
                  }`}
                >
                  Satellite
                </button>
              </div>
            </div>

            {/* Interactive Simulated Map */}
            <div className={`h-64 sm:h-72 rounded-2xl relative overflow-hidden flex items-center justify-center border border-outline-variant/30 transition-all ${
              mapMode === 'satellite' ? 'bg-slate-900' : 'bg-slate-100'
            }`}>
              
              {/* Map background patterns */}
              {mapMode === 'satellite' ? (
                <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(#a33e00_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
              )}

              {/* Target Location Hotspot */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center animate-ping absolute"></div>
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-xl relative z-20 border-2 border-white">
                  <Radio className="w-6 h-6" />
                </div>
                <div className="mt-3 bg-inverse-surface/95 text-white px-3 py-1.5 rounded-xl text-xs font-mono shadow-2xl backdrop-blur-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Shoreditch High St, London E1 6GJ</span>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-outline-variant/30 text-[10px] font-mono text-secondary flex items-center gap-2">
                <span>Lat: 51.5246° N</span>
                <span>Long: 0.0781° W</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-secondary pt-1">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Hotspot Signal Triangulated (94% Match)
              </span>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-primary font-bold flex items-center gap-1 hover:underline"
              >
                <span>Open External GIS</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Messenger with Forensic Investigator */}
          <div id="chat-section" className="glass-card rounded-[28px] p-6 space-y-4 bg-white border border-outline-variant/30 scroll-mt-24">
            
            {/* Investigator Profile Header */}
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="/img/avatar-investigator.jpg"
                    alt="Investigator J. Miller"
                    className="w-11 h-11 rounded-full object-cover border-2 border-primary/30"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-on-surface">Investigator J. Miller</h3>
                  <p className="text-[11px] text-secondary">Cyber-Physical Forensics Specialist • Dispatch #4492</p>
                </div>
              </div>

              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-200">
                ONLINE • DIRECT DISPATCH
              </span>
            </div>

            {/* Chat Messages Feed */}
            <div className="h-56 overflow-y-auto space-y-3 p-2 border border-outline-variant/20 rounded-2xl bg-surface-container-low/40">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 text-xs ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'investigator' && (
                    <img
                      src={msg.avatarUrl || "/img/avatar-investigator.jpg"}
                      alt={msg.senderName}
                      className="w-7 h-7 rounded-full object-cover mt-1 shrink-0"
                    />
                  )}
                  
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-primary text-on-primary font-medium rounded-br-none shadow-sm'
                        : 'bg-white text-on-surface border border-outline-variant/30 rounded-bl-none shadow-sm'
                    }`}
                  >
                    <p className="font-bold text-[10px] mb-1 opacity-80">{msg.senderName}</p>
                    <p>{msg.text}</p>
                    <span className="block text-[9px] mt-1 opacity-70 text-right font-mono">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your question or updates for Investigator Miller..."
                className="flex-grow bg-surface-container-low border border-outline-variant/40 rounded-xl px-4 py-3 text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
                id="investigator-chat-input"
              />
              <button
                type="submit"
                className="bg-primary text-on-primary px-4 py-3 rounded-xl font-bold hover:bg-primary-container transition-all flex items-center gap-1 shrink-0 text-xs active:scale-95"
                id="investigator-chat-send-btn"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>

          </div>

        </div>

      </div>

    </div>
  );
};
