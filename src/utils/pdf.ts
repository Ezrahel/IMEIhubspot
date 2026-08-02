import { IncidentReport } from '../types';
import { formatIncidentTimestamp } from './format';

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;

type Cursor = { y: number };

async function ensurePage(doc: InstanceType<typeof import('jspdf')['jsPDF']>, c: Cursor, needed: number): Promise<void> {
  if (c.y + needed > PAGE_H - MARGIN) {
    doc.addPage();
    c.y = MARGIN;
  }
}

async function heading(doc: InstanceType<typeof import('jspdf')['jsPDF']>, c: Cursor, text: string): Promise<void> {
  await ensurePage(doc, c, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(28, 28, 28);
  doc.text(text.toUpperCase(), MARGIN, c.y);
  c.y += 16;
  doc.setDrawColor(220, 220, 220);
  doc.setLineWidth(0.6);
  doc.line(MARGIN, c.y, PAGE_W - MARGIN, c.y);
  c.y += 12;
}

async function labelValue(
  doc: InstanceType<typeof import('jspdf')['jsPDF']>,
  c: Cursor,
  label: string,
  value: string,
): Promise<void> {
  const lines = doc.splitTextToSize(value, CONTENT_W - 140) as string[];
  await ensurePage(doc, c, lines.length * 14 + 4);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(90, 90, 90);
  doc.text(label, MARGIN, c.y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(28, 28, 28);
  doc.text(lines, MARGIN + 140, c.y);
  c.y += lines.length * 14 + 6;
}

async function paragraph(
  doc: InstanceType<typeof import('jspdf')['jsPDF']>,
  c: Cursor,
  text: string,
): Promise<void> {
  const lines = doc.splitTextToSize(text, CONTENT_W) as string[];
  await ensurePage(doc, c, lines.length * 14 + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(28, 28, 28);
  doc.text(lines, MARGIN, c.y);
  c.y += lines.length * 14 + 4;
}

async function fileRow(
  doc: InstanceType<typeof import('jspdf')['jsPDF']>,
  c: Cursor,
  label: string,
  name: string,
  meta: string,
): Promise<void> {
  const text = `${label} ${name}`;
  const metaLine = `[${meta}]`;
  await ensurePage(doc, c, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 28, 28);
  doc.text(text, MARGIN, c.y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(22, 132, 88);
  doc.text(metaLine, PAGE_W - MARGIN - doc.getTextWidth(metaLine), c.y);
  c.y += 15;
}

export async function downloadDossierPdf(report: IncidentReport): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const c: Cursor = { y: MARGIN };

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(163, 62, 0);
  doc.text('IMEIHUBSPOT GLOBAL SECURITY', MARGIN, c.y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('NATIONAL DEVICE REGISTRY & POLICE DISPATCH', MARGIN, c.y + 12);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(190, 30, 45);
  doc.text(`CASE FILE: ${report.caseId}`, PAGE_W - MARGIN, c.y, { align: 'right' });
  doc.setTextColor(120, 120, 120);
  doc.setFontSize(8);
  doc.text(`STATUS: ${report.priority}`, PAGE_W - MARGIN, c.y + 12, { align: 'right' });
  c.y += 48;

  heading(doc, c, 'Asset Information');
  labelValue(doc, c, 'Asset Name', report.deviceName);
  labelValue(doc, c, 'IMEI', report.deviceImei);
  c.y += 6;

  heading(doc, c, 'Incident Details');
  labelValue(doc, c, 'Timestamp', formatIncidentTimestamp(report.date, report.time));
  labelValue(doc, c, 'Location', report.lastLocationAddress);
  if (report.gpsCoordinates) labelValue(doc, c, 'GPS', report.gpsCoordinates);
  c.y += 4;
  paragraph(doc, c, report.description || 'No description provided.');
  c.y += 6;

  heading(doc, c, 'Verified Evidence Attachments');
  if (report.ownershipProofFiles.length === 0 && report.evidenceFiles.length === 0) {
    paragraph(doc, c, 'No attachments recorded.');
  } else {
    report.ownershipProofFiles.forEach((f) => fileRow(doc, c, '[PROOF]', f.name, `VERIFIED ${f.size}`));
    report.evidenceFiles.forEach((f) => fileRow(doc, c, '[EVIDENCE]', f.name, `${f.status || 'VERIFIED'} ${f.size}`));
  }
  c.y += 6;

  heading(doc, c, 'Global IMEI Blacklist Notice');
  paragraph(
    doc,
    c,
    `This hardware has been flagged as stolen on the IMEIhubspot global registry. Unauthorized resale, technical servicing, or activation attempts will trigger automated police telemetry coordinates. Reward incentive: $${report.rewardAmount.toLocaleString()} USD (${report.rewardEnabled ? 'enabled' : 'disabled'}).`,
  );
  c.y += 10;

  ensurePage(doc, c, 24);
  doc.setDrawColor(200, 200, 200);
  doc.line(MARGIN, c.y, PAGE_W - MARGIN, c.y);
  c.y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('Signature: Investigator J. Miller (Forensic Dispatch)', MARGIN, c.y);
  doc.text(`Digital Hash: ${report.caseId.replace(/[^A-Z0-9]/gi, '')}-IMEIhubspot-OS`, PAGE_W - MARGIN, c.y, { align: 'right' });

  doc.save(`${report.caseId}-police-dossier.pdf`);
}
