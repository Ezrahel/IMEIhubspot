import React, { useEffect, useState } from 'react';
import {
  PageView,
  Device,
  IncidentDraft,
  IncidentReport,
  TimelineItem,
  ChatMessage,
} from './types';
import { INITIAL_DEVICES, INITIAL_CASE, INITIAL_TIMELINE, INITIAL_CHAT } from './data/mockData';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

// View Components
import { LandingView } from './components/views/LandingView';
import { SelectDeviceView } from './components/views/SelectDeviceView';
import { IncidentDetailsView } from './components/views/IncidentDetailsView';
import { ReviewSubmitView } from './components/views/ReviewSubmitView';
import { ActiveCaseView } from './components/views/ActiveCaseView';
import { DevicesView } from './components/views/DevicesView';

// Modals
import { AddDeviceModal } from './components/Modals/AddDeviceModal';
import { PdfExportModal } from './components/Modals/PdfExportModal';

// Logic + helpers
import { buildCaseFromDraft, buildTimeline } from './utils/case';
import { getFallbackReply, INVESTIGATOR_AVATAR, INVESTIGATOR_NAME } from './utils/chat';
import { fetchInvestigatorReply, submitReportToApi } from './api/client';
import { loadState, saveState, clearState, STORAGE_KEYS } from './utils/storage';
import { toLocalDateInput, toLocalTimeInput } from './utils/format';

const USER_NAME = 'Ademola Olushola';

function createEmptyDraft(device: Device): IncidentDraft {
  return {
    deviceId: device.id,
    deviceName: device.name,
    deviceImei: device.imei,
    date: toLocalDateInput(),
    time: toLocalTimeInput(),
    lastLocationAddress: device.location || '',
    gpsCoordinates: device.location ? undefined : undefined,
    description: '',
    rewardEnabled: true,
    rewardAmount: 500,
    ownershipProofFiles: [],
    evidenceFiles: [],
  };
}

export function App() {
  const [currentView, setCurrentView] = useState<PageView>('landing');
  const [devices, setDevices] = useState<Device[]>(() => loadState(STORAGE_KEYS.devices, INITIAL_DEVICES));
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('dev-1');
  const [currentCase, setCurrentCase] = useState<IncidentReport>(() => loadState(STORAGE_KEYS.currentCase, INITIAL_CASE));
  const [timeline, setTimeline] = useState<TimelineItem[]>(() => loadState(STORAGE_KEYS.timeline, INITIAL_TIMELINE));
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => loadState(STORAGE_KEYS.chat, INITIAL_CHAT));
  const [draft, setDraft] = useState<IncidentDraft | null>(() => loadState(STORAGE_KEYS.draft, null));

  // Modals state
  const [isAddDeviceOpen, setIsAddDeviceOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const selectedDevice = devices.find((d) => d.id === selectedDeviceId) || devices[0];

  // Persist state across reloads
  useEffect(() => saveState(STORAGE_KEYS.devices, devices), [devices]);
  useEffect(() => saveState(STORAGE_KEYS.currentCase, currentCase), [currentCase]);
  useEffect(() => saveState(STORAGE_KEYS.timeline, timeline), [timeline]);
  useEffect(() => saveState(STORAGE_KEYS.chat, chatMessages), [chatMessages]);
  useEffect(() => {
    if (draft) saveState(STORAGE_KEYS.draft, draft);
    else clearState(STORAGE_KEYS.draft);
  }, [draft]);

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddDevice = (newDeviceData: Omit<Device, 'id'>) => {
    const newId = `dev-${Date.now()}`;
    const newDev: Device = {
      ...newDeviceData,
      id: newId,
    };
    setDevices((prev) => [newDev, ...prev]);
    setSelectedDeviceId(newId);
  };

  const handleSelectDeviceForReport = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    setDraft(null);
    handleNavigate('select-device');
  };

  const handleStartIncidentDetails = () => {
    if (!selectedDevice) return;
    setDraft((prev) => (prev && prev.deviceId === selectedDevice.id ? prev : createEmptyDraft(selectedDevice)));
    setCurrentView('incident-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitReport = (reportDraft: IncidentDraft) => {
    const report = buildCaseFromDraft(reportDraft);
    setCurrentCase(report);

    setDevices((prev) =>
      prev.map((d) => (d.id === reportDraft.deviceId ? { ...d, status: 'reported_stolen' as const } : d)),
    );

    setTimeline(buildTimeline(reportDraft, report.caseId));

    // Best-effort mirror to the API server when it is running.
    void submitReportToApi(report);

    setDraft(null);
    setCurrentView('active-case');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = async (userText: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      senderName: USER_NAME,
      text: userText,
      timestamp: 'Just now',
    };
    setChatMessages((prev) => [...prev, userMsg]);

    // Prefer a real Gemini-backed reply from the API server, fall back to rule-based.
    const apiText = await fetchInvestigatorReply(userText, currentCase);
    const replyText = apiText ?? getFallbackReply(userText, currentCase);

    const replyMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'investigator',
      senderName: INVESTIGATOR_NAME,
      text: replyText,
      timestamp: 'Just now',
      avatarUrl: INVESTIGATOR_AVATAR,
    };
    setChatMessages((prev) => [...prev, replyMsg]);
  };

  const showSidebar =
    currentView === 'dashboard' ||
    currentView === 'devices' ||
    currentView === 'select-device' ||
    currentView === 'incident-details' ||
    currentView === 'review-submit' ||
    currentView === 'active-case';

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface flex flex-col overflow-x-clip selection:bg-primary/20 selection:text-primary">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenAddDevice={() => setIsAddDeviceOpen(true)}
        activeCaseId={currentCase.caseId}
        deviceCount={devices.length}
      />

      <div className="flex flex-1 w-full max-w-[1440px] mx-auto">
        {showSidebar && (
          <Sidebar
            currentView={currentView}
            onNavigate={handleNavigate}
            activeCaseCount={1}
          />
        )}

        <main className="flex-1 w-full min-w-0">
          {currentView === 'landing' && (
            <LandingView
              onNavigate={handleNavigate}
              onSelectPlan={() => handleNavigate('select-device')}
              activeCaseId={currentCase.caseId}
            />
          )}

          {currentView === 'select-device' && (
            <SelectDeviceView
              devices={devices}
              selectedDeviceId={selectedDeviceId}
              onSelectDevice={(id) => setSelectedDeviceId(id)}
              onNavigate={handleNavigate}
              onNextStep={handleStartIncidentDetails}
            />
          )}

          {currentView === 'incident-details' && selectedDevice && (
            <IncidentDetailsView
              draft={draft ?? createEmptyDraft(selectedDevice)}
              device={selectedDevice}
              onDraftChange={setDraft}
              onNavigate={handleNavigate}
              onNextStep={() => handleNavigate('review-submit')}
              onPrevStep={() => handleNavigate('select-device')}
            />
          )}

          {currentView === 'review-submit' && draft && selectedDevice && (
            <ReviewSubmitView
              draft={draft}
              device={selectedDevice}
              onNavigate={handleNavigate}
              onPrevStep={() => handleNavigate('incident-details')}
              onSubmitReport={handleSubmitReport}
            />
          )}

          {currentView === 'active-case' && (
            <ActiveCaseView
              currentCase={currentCase}
              timeline={timeline}
              chatMessages={chatMessages}
              onSendMessage={handleSendMessage}
              onNavigate={handleNavigate}
              onOpenPdfModal={() => setIsPdfModalOpen(true)}
            />
          )}

          {(currentView === 'devices' || currentView === 'dashboard') && (
            <DevicesView
              devices={devices}
              onNavigate={handleNavigate}
              onOpenAddDevice={() => setIsAddDeviceOpen(true)}
              activeCaseId={currentCase.caseId}
              onSelectDeviceForReport={handleSelectDeviceForReport}
            />
          )}
        </main>
      </div>

      <Footer />

      <AddDeviceModal
        isOpen={isAddDeviceOpen}
        onClose={() => setIsAddDeviceOpen(false)}
        onAddDevice={handleAddDevice}
      />

      <PdfExportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        report={currentCase}
      />
    </div>
  );
}

export default App;
