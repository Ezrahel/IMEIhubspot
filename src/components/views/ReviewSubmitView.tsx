import React from 'react';
import { PageView, IncidentDraft, Device } from '../../types';
import { Stepper } from '../Stepper';
import { ShieldAlert, ArrowLeft, CheckCircle2, FileText, MapPin, Lock, DollarSign, Calendar, FileCheck } from 'lucide-react';
import { formatIncidentTimestamp } from '../../utils/format';

interface ReviewSubmitViewProps {
  draft: IncidentDraft;
  device: Device;
  onNavigate: (view: PageView) => void;
  onPrevStep: () => void;
  onSubmitReport: (draft: IncidentDraft) => void;
}

export const ReviewSubmitView: React.FC<ReviewSubmitViewProps> = ({
  draft,
  device,
  onNavigate,
  onPrevStep,
  onSubmitReport,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport(draft);
  };

  const attachmentCount = draft.ownershipProofFiles.length + draft.evidenceFiles.length;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-primary tracking-widest uppercase">
              <ShieldAlert className="w-4 h-4" />
              <span>STEP 3 OF 3 • REVIEW &amp; DISPATCH</span>
            </div>
            <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">Confirm Before Dispatch</h1>
          </div>

          <button
            onClick={onPrevStep}
            className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-on-surface bg-surface-container-low px-3 py-2 rounded-xl transition-colors border border-outline-variant/30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Incident Details</span>
          </button>
        </div>

        <Stepper currentStep={3} deviceName={device.name} />
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card rounded-[28px] p-6 sm:p-8 space-y-6 bg-white border border-outline-variant/30">
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="font-headline-md text-xl font-bold text-on-surface">Incident Dossier Summary</h2>
              <p className="text-xs sm:text-sm text-secondary">
                Please review the information below. Dispatching is irreversible until the case is recovered or closed.
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
                <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">Asset</p>
                  <p className="font-bold text-on-surface">{draft.deviceName}</p>
                  <p className="font-mono text-xs text-secondary">{draft.deviceImei} • SN {device.serialNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
                <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">Incident Timestamp</p>
                  <p className="font-semibold text-on-surface">{formatIncidentTimestamp(draft.date, draft.time)}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">Last Known Location</p>
                  <p className="font-semibold text-on-surface">{draft.lastLocationAddress}</p>
                  {draft.gpsCoordinates && <p className="font-mono text-xs text-secondary">{draft.gpsCoordinates}</p>}
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
                <DollarSign className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">Recovery Reward</p>
                  <p className="font-semibold text-on-surface">
                    {draft.rewardEnabled ? `$${draft.rewardAmount.toLocaleString()} USD` : 'Disabled'}
                  </p>
                </div>
              </div>

              {draft.description && (
                <div className="p-4 bg-surface-container-low rounded-2xl">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">Description</p>
                  <p className="text-on-surface leading-relaxed">{draft.description}</p>
                </div>
              )}

              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
                <FileCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">Attachments</p>
                  <p className="font-semibold text-on-surface">
                    {attachmentCount} file{attachmentCount === 1 ? '' : 's'} attached locally
                  </p>
                  {attachmentCount > 0 && (
                    <ul className="mt-2 space-y-1">
                      {draft.ownershipProofFiles.map((f, i) => (
                        <li key={i} className="font-mono text-xs text-secondary truncate">
                          [PROOF] {f.name} ({f.size})
                        </li>
                      ))}
                      {draft.evidenceFiles.map((f, i) => (
                        <li key={i} className="font-mono text-xs text-secondary truncate">
                          [EVIDENCE] {f.name} ({f.size})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-[28px] p-6 space-y-6 bg-white border border-outline-variant/40 shadow-xl sticky top-24">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">DISPATCH READY</p>
                <h3 className="font-bold text-base text-on-surface">{draft.deviceName}</h3>
              </div>
              <span className="bg-primary/10 text-primary text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full">
                PRIORITY ALPHA
              </span>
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
              type="submit"
              className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-container shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-95 text-sm"
              id="submit-theft-report-btn"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Submit &amp; Dispatch Case</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-secondary font-medium pt-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Local draft retained until dispatch is confirmed</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('devices')}
            className="w-full py-3 border border-outline-variant/40 rounded-xl font-bold text-xs text-secondary hover:bg-surface-container transition-colors"
          >
            Cancel Report
          </button>
        </div>
      </form>

      <div className="flex items-center gap-2 text-xs text-secondary">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Demo environment: reports are stored locally in your browser and, when the API server is running, mirrored to
          its data store.
        </span>
      </div>
    </div>
  );
};
