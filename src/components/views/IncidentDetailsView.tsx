import React, { useRef } from 'react';
import { PageView, Device, IncidentDraft } from '../../types';
import {
  ShieldAlert,
  MapPin,
  FileText,
  DollarSign,
  Lock,
  ArrowLeft,
  ArrowRight,
  Camera,
  X,
} from 'lucide-react';
import { Stepper } from '../Stepper';
import { formatFileSize } from '../../utils/format';

interface IncidentDetailsViewProps {
  draft: IncidentDraft;
  device: Device;
  onDraftChange: (draft: IncidentDraft) => void;
  onNavigate: (view: PageView) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const IncidentDetailsView: React.FC<IncidentDetailsViewProps> = ({
  draft,
  device,
  onDraftChange,
  onNavigate,
  onNextStep,
  onPrevStep,
}) => {
  const ownershipInputRef = useRef<HTMLInputElement>(null);
  const evidenceInputRef = useRef<HTMLInputElement>(null);

  const update = (patch: Partial<IncidentDraft>) => onDraftChange({ ...draft, ...patch });

  const handleUseGps = () => {
    update({
      lastLocationAddress: 'Victoria Island, Lagos (GPS Telemetry Pin)',
      gpsCoordinates: '6.4281° N, 3.4219° E',
    });
  };

  const handleOwnershipFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (!files.length) return;
    update({
      ownershipProofFiles: [
        ...draft.ownershipProofFiles,
        ...files.map((f) => ({ name: f.name, size: formatFileSize(f.size), progress: 100 })),
      ],
    });
    e.target.value = '';
  };

  const handleEvidenceFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (!files.length) return;
    update({
      evidenceFiles: [
        ...draft.evidenceFiles,
        ...files.map((f) => ({ name: f.name, size: formatFileSize(f.size), progress: 100, status: 'Attached' })),
      ],
    });
    e.target.value = '';
  };

  const removeOwnershipFile = (idx: number) => {
    update({ ownershipProofFiles: draft.ownershipProofFiles.filter((_, i) => i !== idx) });
  };

  const removeEvidenceFile = (idx: number) => {
    update({ evidenceFiles: draft.evidenceFiles.filter((_, i) => i !== idx) });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-primary tracking-widest uppercase">
              <ShieldAlert className="w-4 h-4" />
              <span>STEP 2 OF 3 • INCIDENT DOCUMENTATION</span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">Report Stolen Asset</h1>
          </div>

          <button
            onClick={onPrevStep}
            className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-on-surface bg-surface-container-low px-3 py-2 rounded-xl transition-colors border border-outline-variant/30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Device Selection</span>
          </button>
        </div>

        <Stepper currentStep={2} deviceName={device.name} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card rounded-[28px] p-6 sm:p-8 space-y-6 bg-white border border-outline-variant/30">
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="font-headline-md text-xl font-bold text-on-surface">1. Occurrence Timestamp &amp; Location</h2>
              <p className="text-xs sm:text-sm text-secondary">Accurate location data allows law enforcement to query nearby CCTV feeds.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-on-surface mb-2">Date of Incident</label>
                <input
                  type="date"
                  value={draft.date}
                  onChange={(e) => update({ date: e.target.value })}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface font-medium focus:outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-2">Approximate Time (UTC)</label>
                <input
                  type="time"
                  value={draft.time}
                  onChange={(e) => update({ time: e.target.value })}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface font-medium focus:outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-on-surface">Last Known Address / Landmark</label>
                <button
                  type="button"
                  onClick={handleUseGps}
                  className="text-xs text-primary font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Use GPS Coordinates</span>
                </button>
              </div>
              <input
                type="text"
                value={draft.lastLocationAddress}
                onChange={(e) => update({ lastLocationAddress: e.target.value })}
                placeholder="Street address, building name, or area..."
                className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface font-medium focus:outline-none focus:border-primary"
                required
              />
              <p className="text-[11px] text-secondary mt-1 font-mono">
                GPS Telemetry: {draft.gpsCoordinates || 'Not set'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface mb-2">Incident Description</label>
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => update({ description: e.target.value })}
                placeholder="Describe what happened, any suspicious activity, or vehicle notes..."
                className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-4 py-3 text-sm text-on-surface font-medium focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>
          </div>

          <div className="glass-card rounded-[28px] p-6 sm:p-8 space-y-6 bg-white border border-outline-variant/30">
            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
              <div>
                <h2 className="font-headline-md text-xl font-bold text-on-surface">2. Optional Recovery Reward</h2>
                <p className="text-xs text-secondary">Incentivize local technicians and finders to safely return your hardware.</p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.rewardEnabled}
                  onChange={(e) => update({ rewardEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {draft.rewardEnabled && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-primary/5 p-4 rounded-2xl border border-primary/20">
                <div className="p-3 bg-primary text-on-primary rounded-xl font-bold text-lg shrink-0 self-start sm:self-auto">$</div>
                <div className="flex-grow">
                  <label className="block text-xs font-bold text-on-surface mb-1">Reward Amount (USD Equivalent)</label>
                  <input
                    type="number"
                    value={draft.rewardAmount}
                    onChange={(e) => update({ rewardAmount: Number(e.target.value) })}
                    className="w-full bg-white border border-outline-variant/40 rounded-xl px-4 py-2 text-sm text-on-surface font-bold focus:outline-none focus:border-primary"
                    min={50}
                    step={50}
                  />
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <p className="text-[10px] text-secondary font-bold uppercase">Estimated Value</p>
                  <p className="text-xs font-mono font-bold text-primary">₦{(draft.rewardAmount * 1550).toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>

          <div className="glass-card rounded-[28px] p-6 sm:p-8 space-y-6 bg-white border border-outline-variant/30">
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="font-headline-md text-xl font-bold text-on-surface">3. Ownership Proof &amp; Evidence Upload</h2>
              <p className="text-xs text-secondary">
                Attach receipts, purchase invoices, or CCTV footage. Files are referenced locally in this demo — nothing is
                uploaded to a server unless you run the API.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-outline-variant/60 rounded-2xl p-5 text-center bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-bold text-xs text-on-surface">Proof of Ownership</p>
                <p className="text-[10px] text-secondary mb-3">PDF, JPG, PNG up to 10MB</p>

                <input
                  ref={ownershipInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={handleOwnershipFiles}
                  className="hidden"
                  id="ownership-file-input"
                />
                <button
                  type="button"
                  onClick={() => ownershipInputRef.current?.click()}
                  className="bg-surface-container-high text-on-surface px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  Browse Receipt File
                </button>

                {draft.ownershipProofFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="mt-3 p-2 bg-white rounded-xl border border-outline-variant/30 text-left flex items-center justify-between text-xs"
                  >
                    <div className="truncate pr-2">
                      <p className="font-bold text-on-surface truncate">{file.name}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">Attached • {file.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeOwnershipFile(idx)}
                      className="text-secondary hover:text-rose-600 transition-colors p-1"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-2 border-dashed border-outline-variant/60 rounded-2xl p-5 text-center bg-surface-container-low/50 hover:bg-surface-container-low transition-colors">
                <Camera className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-bold text-xs text-on-surface">CCTV or Photo Evidence</p>
                <p className="text-[10px] text-secondary mb-3">Photos of suspect, vehicle, scene</p>

                <input
                  ref={evidenceInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleEvidenceFiles}
                  className="hidden"
                  id="evidence-file-input"
                />
                <button
                  type="button"
                  onClick={() => evidenceInputRef.current?.click()}
                  className="bg-surface-container-high text-on-surface px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  Browse Evidence Photo
                </button>

                {draft.evidenceFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="mt-3 p-2 bg-white rounded-xl border border-outline-variant/30 text-left flex items-center justify-between text-xs"
                  >
                    <div className="truncate pr-2">
                      <p className="font-bold text-on-surface truncate">{file.name}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">{file.status || 'Attached'} • {file.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeEvidenceFile(idx)}
                      className="text-secondary hover:text-rose-600 transition-colors p-1"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-[28px] p-6 space-y-6 bg-white border border-outline-variant/40 shadow-xl sticky top-24">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">DOSSIER PREVIEW</p>
                <h3 className="font-bold text-base text-on-surface">{device.name}</h3>
              </div>
              <span className="bg-primary/10 text-primary text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full">
                PRIORITY ALPHA
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-secondary">Device Model:</span>
                <span className="font-semibold text-on-surface">{device.specs}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-secondary">Registered IMEI:</span>
                <span className="font-mono font-bold text-on-surface">{device.imei}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-secondary">Incident Timestamp:</span>
                <span className="font-mono text-on-surface">
                  {draft.date} @ {draft.time} UTC
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-secondary">Reward Incentive:</span>
                <span className="font-bold text-primary">
                  {draft.rewardEnabled ? `$${draft.rewardAmount} USD` : 'Disabled'}
                </span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 space-y-2">
              <div className="flex items-center justify-between font-bold text-xs">
                <span>Recovery Estimate</span>
                <span className="text-sm">84% PROBABILITY</span>
              </div>
              <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full w-[84%] rounded-full"></div>
              </div>
            </div>

            <button
              type="button"
              onClick={onNextStep}
              className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-container shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-95 text-sm"
              id="continue-to-review-btn"
            >
              <span>Next: Review &amp; Submit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-secondary font-medium pt-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Draft kept locally until dispatch</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
