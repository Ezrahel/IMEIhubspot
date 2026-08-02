import React from 'react';

export const RECOVERY_STEPS = ['Select Device', 'Incident Details', 'Review & Submit'] as const;

interface StepperProps {
  currentStep: number;
  deviceName?: string;
}

const STEP_HINTS: Record<string, string> = {
  'Select Device': 'Choose stolen asset',
  'Incident Details': 'Date, location & notes',
  'Review & Submit': 'Confirm & dispatch alert',
};

export const Stepper: React.FC<StepperProps> = ({ currentStep, deviceName }) => {
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:gap-4 border-b border-outline-variant/30 pb-5 sm:pb-6">
      {RECOVERY_STEPS.map((label, idx) => {
        const step = idx + 1;
        const state = step < currentStep ? 'done' : step === currentStep ? 'active' : 'todo';

        let subtitle = STEP_HINTS[label];
        if (state === 'done' && label === 'Select Device' && deviceName) subtitle = deviceName;

        return (
          <div
            key={label}
            className={`flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl ${
              state === 'done'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : state === 'active'
                ? 'bg-primary/10 border border-primary/30'
                : 'bg-surface-container-low text-secondary opacity-70'
            }`}
          >
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full font-bold flex items-center justify-center text-xs sm:text-sm shrink-0 ${
                state === 'done'
                  ? 'bg-emerald-600 text-white'
                  : state === 'active'
                  ? 'bg-primary text-on-primary shadow-md shadow-primary/20'
                  : 'bg-surface-container-high text-secondary'
              }`}
            >
              {state === 'done' ? '✓' : step}
            </div>
            <div className="min-w-0">
              <p
                className={`font-bold text-[10px] sm:text-sm truncate ${
                  state === 'active' ? 'text-primary' : state === 'done' ? 'text-emerald-800' : 'text-secondary'
                }`}
              >
                {label}
              </p>
              <p className="text-[10px] sm:text-xs text-secondary truncate hidden sm:block">{subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
