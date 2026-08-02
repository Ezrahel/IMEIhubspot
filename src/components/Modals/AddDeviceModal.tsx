import React, { useState } from 'react';
import { Device } from '../../types';
import { X, ShieldCheck, Laptop, Smartphone, Tablet } from 'lucide-react';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDevice: (device: Omit<Device, 'id'>) => void;
}

export const AddDeviceModal: React.FC<AddDeviceModalProps> = ({
  isOpen,
  onClose,
  onAddDevice,
}) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'laptop' | 'smartphone' | 'tablet'>('smartphone');
  const [imei, setImei] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [specs, setSpecs] = useState('');
  const [location, setLocation] = useState('Lagos, Nigeria');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !imei || !serialNumber) return;

    onAddDevice({
      name,
      type,
      imei: imei.includes('-') ? imei : `${imei.slice(0, 4)}-${imei.slice(4, 8)}-XXXX`,
      serialNumber,
      specs: specs || 'Standard Verified Hardware',
      status: 'synced',
      lastSync: 'Just now',
      ownerName: 'Ademola Olushola',
      location,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-outline-variant/30 rounded-[32px] p-5 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative max-h-[calc(100vh-2rem)] overflow-y-auto">
        
        <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-on-primary" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-on-surface">Register Device Passport</h2>
              <p className="text-xs text-secondary">Issue digital ownership certificate on IMEIhubspot registry</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-secondary hover:text-on-surface rounded-full hover:bg-surface-container-high"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-on-surface mb-1">Device Name</label>
            <input
              type="text"
              required
              placeholder="e.g. MacBook Pro 14 M3 or Samsung S24 Ultra"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:border-primary font-medium"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setType('smartphone')}
              className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                type === 'smartphone' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/40 text-secondary'
              }`}
            >
              <Smartphone className="w-5 h-5" />
              <span>Phone</span>
            </button>
            <button
              type="button"
              onClick={() => setType('laptop')}
              className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                type === 'laptop' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/40 text-secondary'
              }`}
            >
              <Laptop className="w-5 h-5" />
              <span>Laptop</span>
            </button>
            <button
              type="button"
              onClick={() => setType('tablet')}
              className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                type === 'tablet' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/40 text-secondary'
              }`}
            >
              <Tablet className="w-5 h-5" />
              <span>Tablet</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-on-surface mb-1">IMEI Number (15 Digits)</label>
              <input
                type="text"
                required
                placeholder="e.g. 352012345678901"
                value={imei}
                onChange={(e) => setImei(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-on-surface font-mono text-xs focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block font-bold text-on-surface mb-1">Serial Number</label>
              <input
                type="text"
                required
                placeholder="e.g. C02XJ0L9982X"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-on-surface font-mono text-xs focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-on-surface mb-1">Hardware Specs</label>
            <input
              type="text"
              placeholder="e.g. M3 Max • 64GB RAM • 2TB SSD"
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block font-bold text-on-surface mb-1">Primary Base Location</label>
            <input
              type="text"
              placeholder="e.g. Victoria Island, Lagos"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-3 border border-outline-variant/40 rounded-xl font-bold hover:bg-surface-container transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-1/2 py-3 bg-primary text-on-primary font-bold rounded-xl hover:bg-primary-container shadow-md shadow-primary/20 transition-all"
            >
              Save & Register
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
