import React, { useState } from 'react';
import { PageView, Device } from '../../types';
import { 
  Laptop, 
  Smartphone, 
  Tablet, 
  Plus, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Wifi, 
  WifiOff, 
  MoreVertical,
  ExternalLink,
  Filter
} from 'lucide-react';

interface DevicesViewProps {
  devices: Device[];
  onNavigate: (view: PageView) => void;
  onOpenAddDevice: () => void;
  activeCaseId: string;
  onSelectDeviceForReport: (deviceId: string) => void;
}

export const DevicesView: React.FC<DevicesViewProps> = ({
  devices,
  onNavigate,
  onOpenAddDevice,
  activeCaseId,
  onSelectDeviceForReport,
}) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'synced' | 'reported_stolen'>('all');

  const filteredDevices = devices.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || 
                          d.imei.toLowerCase().includes(search.toLowerCase()) ||
                          d.serialNumber.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === 'all' || d.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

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
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">Registered Fleet Devices</h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Manage hardware passports, sync status, and active theft protection shields.
          </p>
        </div>

        <button
          onClick={onOpenAddDevice}
          className="bg-primary text-on-primary font-bold px-4 py-2.5 rounded-xl hover:bg-primary-container shadow-md shadow-primary/20 transition-all flex items-center gap-2 text-xs sm:text-sm active:scale-95"
          id="add-device-main-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Device</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30">
        
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by device name, IMEI, or serial..."
            className="w-full bg-white border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto text-xs font-semibold">
          <span className="text-secondary shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              filterStatus === 'all' ? 'bg-primary text-white font-bold' : 'bg-white text-secondary hover:text-on-surface'
            }`}
          >
            All ({devices.length})
          </button>
          <button
            onClick={() => setFilterStatus('synced')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              filterStatus === 'synced' ? 'bg-primary text-white font-bold' : 'bg-white text-secondary hover:text-on-surface'
            }`}
          >
            Synced / Safe
          </button>
          <button
            onClick={() => setFilterStatus('reported_stolen')}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              filterStatus === 'reported_stolen' ? 'bg-rose-600 text-white font-bold' : 'bg-white text-rose-700 hover:bg-rose-50'
            }`}
          >
            Stolen / Active Case
          </button>
        </div>

      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevices.map((device) => (
          <div
            key={device.id}
            className={`glass-card rounded-[28px] p-6 space-y-4 bg-white border transition-all hover:shadow-xl ${
              device.status === 'reported_stolen'
                ? 'border-2 border-rose-500 shadow-rose-500/10'
                : 'border-outline-variant/30'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-3 bg-surface-container-high rounded-2xl shrink-0">
                  {getDeviceIcon(device.type)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base text-on-surface truncate">{device.name}</h3>
                  <p className="text-xs text-secondary font-mono truncate">{device.specs}</p>
                </div>
              </div>

              {device.status === 'reported_stolen' ? (
                <span className="bg-rose-600 text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full animate-pulse shrink-0">
                  STOLEN
                </span>
              ) : (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  PROTECTED
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs text-secondary pt-2 border-t border-outline-variant/20">
              <div className="flex justify-between gap-2">
                <span className="shrink-0">IMEI Passport:</span>
                <span className="font-mono font-bold text-on-surface text-right break-all">{device.imei}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">Serial Number:</span>
                <span className="font-mono text-on-surface text-right break-all">{device.serialNumber}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">Last Telemetry Sync:</span>
                <span className="font-semibold text-emerald-700 text-right shrink-0">{device.lastSync}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="shrink-0">Last Location:</span>
                <span className="text-on-surface truncate max-w-[160px] text-right">{device.location}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              {device.status === 'reported_stolen' ? (
                <button
                  onClick={() => onNavigate('active-case')}
                  className="w-full bg-rose-600 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-rose-700 transition-colors flex items-center justify-center gap-1.5"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>View Case {activeCaseId}</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    onSelectDeviceForReport(device.id);
                    onNavigate('select-device');
                  }}
                  className="w-full bg-surface-container-high hover:bg-primary hover:text-white text-on-surface font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <AlertTriangle className="w-4 h-4 text-primary" />
                  <span>Report Theft</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
