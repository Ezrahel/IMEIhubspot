import React, { useState } from 'react';
import { PageView, Device } from '../../types';
import {
  Laptop,
  Smartphone,
  Tablet,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  X,
  ShieldAlert,
  MapPin,
  Radio,
  FileCheck,
  Lock
} from 'lucide-react';
import { Stepper } from '../Stepper';

interface SelectDeviceViewProps {
  devices: Device[];
  selectedDeviceId: string;
  onSelectDevice: (deviceId: string) => void;
  onNavigate: (view: PageView) => void;
  onNextStep: () => void;
}

export const SelectDeviceView: React.FC<SelectDeviceViewProps> = ({
  devices,
  selectedDeviceId,
  onSelectDevice,
  onNavigate,
  onNextStep,
}) => {
  const selectedDevice = devices.find(d => d.id === selectedDeviceId) || devices[0];

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'laptop': return <Laptop className="w-6 h-6 text-primary" />;
      case 'smartphone': return <Smartphone className="w-6 h-6 text-primary" />;
      case 'tablet': return <Tablet className="w-6 h-6 text-primary" />;
      default: return <Laptop className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      
      {/* Recovery Top Header & Stepper */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-primary tracking-widest uppercase">
              <ShieldAlert className="w-4 h-4" />
              <span>STOLEN ASSET DISPATCH PROTOCOL</span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">Initiate Recovery</h1>
          </div>
          
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-on-surface bg-surface-container-low px-3 py-2 rounded-xl transition-colors border border-outline-variant/30"
          >
            <X className="w-4 h-4" />
            <span>Cancel & Exit</span>
          </button>
        </div>

        {/* 3-Step Progress Stepper */}
        <Stepper currentStep={1} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Device Selection (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-1">
            <h2 className="font-headline-md text-xl font-bold text-on-surface">Which device was stolen or missing?</h2>
            <p className="text-secondary text-xs sm:text-sm">
              Select from your registered hardware inventory. If your device is not listed, you can register a new one.
            </p>
          </div>

          {/* Registered Devices Radio Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {devices.map((device) => {
              const isSelected = selectedDeviceId === device.id;
              return (
                <div
                  key={device.id}
                  onClick={() => onSelectDevice(device.id)}
                  className={`glass-card rounded-[24px] p-5 cursor-pointer transition-all duration-300 relative border-2 ${
                    isSelected
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10 -translate-y-1'
                      : 'border-outline-variant/30 hover:border-primary/50 hover:bg-surface-container-low/80'
                  }`}
                >
                  {/* Selection Radio Dot */}
                  <div className="absolute top-5 right-5">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected ? 'border-primary bg-primary' : 'border-outline-variant/60'
                    }`}>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-on-primary" />}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-3 bg-surface-container-high rounded-2xl shrink-0">
                      {getDeviceIcon(device.type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-on-surface pr-8">{device.name}</h3>
                      <p className="text-xs font-mono text-secondary mt-0.5">IMEI: {device.imei}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-secondary pt-3 border-t border-outline-variant/20">
                    <div className="flex justify-between gap-2">
                      <span className="shrink-0">Serial:</span>
                      <span className="font-mono text-on-surface font-semibold text-right break-all">{device.serialNumber}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="shrink-0">Specs:</span>
                      <span className="text-on-surface truncate max-w-[140px] text-right">{device.specs}</span>
                    </div>
                    <div className="flex justify-between items-center gap-2 pt-1">
                      <span className="shrink-0">Last Network Sync:</span>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap shrink-0">
                        {device.lastSync}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action CTA Box */}
          <div className="p-6 bg-surface-container-high/60 rounded-[24px] border border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-sm text-on-surface">Selected Asset: {selectedDevice.name}</p>
              <p className="text-xs text-secondary mt-0.5">Ready to enter incident location, timestamp, and theft report notes.</p>
            </div>

            <button
              onClick={onNextStep}
              className="w-full sm:w-auto bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold hover:bg-primary-container shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-95"
              id="continue-to-incident-details-btn"
            >
              <span>Next: Incident Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Right Column: Recovery Protocol & Map Preview (1 col) */}
        <div className="space-y-6">
          
          {/* Last Known Location Preview Card */}
          <div className="glass-card rounded-[24px] p-5 space-y-4 border border-outline-variant/40 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Last Telemetry Position</span>
              </span>
              <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                ENCRYPTED
              </span>
            </div>

            {/* Simulated Map Visual */}
            <div className="h-40 bg-surface-container-high rounded-2xl relative overflow-hidden flex items-center justify-center border border-outline-variant/20">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 opacity-90"></div>
              {/* Map grid lines simulation */}
              <div className="absolute inset-0 bg-[radial-gradient(#a33e00_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
              
              {/* Target Marker */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center animate-ping absolute"></div>
                <div className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center shadow-lg relative z-20">
                  <Radio className="w-5 h-5" />
                </div>
                <div className="mt-2 bg-inverse-surface text-white text-[10px] font-mono px-2 py-1 rounded-md shadow-md">
                  {selectedDevice.location || '51.5246° N, 0.0781° W'}
                </div>
              </div>
            </div>

            <div className="text-xs space-y-1 text-secondary">
              <p className="font-semibold text-on-surface">{selectedDevice.name}</p>
              <p>{selectedDevice.location}</p>
            </div>
          </div>

          {/* Recovery Protocol Feature List */}
          <div className="glass-card rounded-[24px] p-6 space-y-4 border border-outline-variant/40 bg-white">
            <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span>IMEIhubspot Protocol Automated Actions</span>
            </h3>

            <div className="space-y-3 text-xs text-secondary">
              <div className="flex gap-3 items-start">
                <FileCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Digital Police Dossier</p>
                  <p>Compiles serial numbers, purchase invoices, and telemetry logs into an official police report.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <ShieldAlert className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Global IMEI Blacklisting</p>
                  <p>Broadcasts asset lockdown to GSMA registries and 14,000+ repair shops.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Encrypted Evidence Locker</p>
                  <p>Safely uploads CCTV footage and receipts protected with zero-knowledge encryption.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
