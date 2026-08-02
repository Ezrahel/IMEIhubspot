import React from 'react';
import { IncidentReport } from '../../types';
import { X, Shield, Download, Printer, CheckCircle2 } from 'lucide-react';
import { downloadDossierPdf } from '../../utils/pdf';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: IncidentReport;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  report,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-[32px] p-5 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative max-h-[calc(100vh-2rem)] overflow-y-auto">
        
        {/* Header Actions */}
        <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-on-primary fill-on-primary" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-on-surface">Digital Police Dossier</h2>
              <p className="text-xs text-secondary">Official Law Enforcement Evidence Document</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-secondary hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors"
              title="Print Document"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-secondary hover:text-on-surface rounded-lg hover:bg-surface-container-high"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Preview Container */}
        <div className="p-6 sm:p-8 border border-outline-variant/30 rounded-2xl bg-surface-container-lowest space-y-6 font-sans text-xs sm:text-sm text-on-surface print:p-0 print:border-none">
          
          <div className="flex justify-between items-start border-b border-black/10 pb-4">
            <div>
              <p className="font-bold text-xl text-primary tracking-tight">IMEIHUBSPOT GLOBAL SECURITY</p>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-mono">NATIONAL DEVICE REGISTRY & POLICE DISPATCH</p>
            </div>
            <div className="text-right">
              <p className="font-mono font-bold text-sm text-rose-600">CASE FILE: {report.caseId}</p>
              <p className="text-[10px] text-secondary font-mono">STATUS: {report.priority}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low p-4 rounded-xl text-xs">
            <div>
              <p className="text-[10px] text-secondary font-bold uppercase">Asset Name</p>
              <p className="font-bold text-sm text-on-surface">{report.deviceName}</p>
              <p className="font-mono text-secondary mt-0.5">IMEI: {report.deviceImei}</p>
            </div>
            <div>
              <p className="text-[10px] text-secondary font-bold uppercase">Incident Timestamp</p>
              <p className="font-bold text-sm text-on-surface">{report.date} @ {report.time} UTC</p>
              <p className="text-secondary mt-0.5">{report.lastLocationAddress}</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-secondary border-b pb-1">Verified Evidence Attachments</h4>
            <div className="space-y-1.5 font-mono text-xs">
              {report.ownershipProofFiles.map((f, i) => (
                <div key={i} className="flex justify-between p-2 bg-surface-container-low rounded-lg">
                  <span>[PROOF] {f.name}</span>
                  <span className="text-emerald-700 font-bold">VERIFIED ({f.size})</span>
                </div>
              ))}
              {report.evidenceFiles.map((f, i) => (
                <div key={i} className="flex justify-between p-2 bg-surface-container-low rounded-lg">
                  <span>[EVIDENCE] {f.name}</span>
                  <span className="text-emerald-700 font-bold">VERIFIED ({f.size})</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 text-xs space-y-1">
            <p className="font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-rose-600" />
              GLOBAL IMEI BLACKLIST NOTICE
            </p>
            <p className="text-[11px] leading-relaxed">
              This hardware has been flagged as stolen on the GSMA global registry. Unauthorized resale, technical servicing, or activation attempts will trigger automated police telemetry coordinates.
            </p>
          </div>

          <div className="pt-4 border-t border-black/10 flex justify-between items-center text-[10px] font-mono text-secondary">
            <span>Signature: Officer J. Miller (Metropolitan Forensics)</span>
            <span>Digital Hash: 8829F-A9912-IMEIhubspot-OS</span>
          </div>
        </div>

        {/* Action button */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border border-outline-variant/40 rounded-xl font-bold text-xs hover:bg-surface-container transition-colors"
          >
            Close Preview
          </button>
          <button
            onClick={() => void downloadDossierPdf(report)}
            className="px-5 py-2.5 bg-primary text-on-primary font-bold rounded-xl text-xs hover:bg-primary-container shadow-md shadow-primary/20 transition-all flex items-center gap-1.5"
            id="download-pdf-btn"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
