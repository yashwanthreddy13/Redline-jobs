import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  Settings as SettingsIcon,
  Shield,
  Palette,
  Bell,
  Sliders,
  Download,
  Trash2,
  CheckCircle2,
  Flame,
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { settings, updateSettings, profile, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [currentSettings, setCurrentSettings] = useState({ ...settings });
  const [accountName, setAccountName] = useState(profile.fullName);
  const [accountEmail, setAccountEmail] = useState(profile.email);
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((res) => setTimeout(res, 400));
    updateSettings(currentSettings);
    updateProfile({ fullName: accountName, email: accountEmail });
    setIsSaving(false);
    addToast({
      title: 'Settings Synchronized',
      message: 'All application preferences saved successfully.',
      type: 'success',
    });
  };

  const handleExportData = () => {
    const dataToExport = {
      profile,
      settings: currentSettings,
      exportedAt: new Date().toISOString(),
      platform: 'REDLINE Jobs Aggregator',
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `redline_candidate_telemetry_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    addToast({
      title: 'Data Telemetry Exported',
      message: 'Downloaded JSON configuration file.',
      type: 'success',
    });
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <SettingsIcon className="w-4 h-4 text-[#B5121B]" />
          <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
            SYSTEM PREFERENCES
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Settings</h1>
        <p className="text-sm text-[#929292] mt-0.5">
          Configure telemetry alerts, cockpit theme, notification frequencies, and privacy.
        </p>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-6">
        {/* Section 1: Account */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <Shield className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Account Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Account Name"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              value={accountEmail}
              onChange={(e) => setAccountEmail(e.target.value)}
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={currentSettings.account.twoFactorEnabled}
                onChange={(e) =>
                  setCurrentSettings({
                    ...currentSettings,
                    account: { ...currentSettings.account, twoFactorEnabled: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-[#B5121B] rounded cursor-pointer"
              />
              <span className="text-xs text-[#F5F5F5] font-medium">
                Enable Hardware Security Key / 2FA Authentication
              </span>
            </label>
          </div>
        </div>

        {/* Section 2: Appearance & Motorcycle Theme */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <Palette className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Cockpit &amp; Visual Aesthetics
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#080808] border border-[#B5121B] flex items-center justify-between">
              <div>
                <p className="font-bold text-[#F5F5F5]">REDLINE Dark (GT650 70/20/10)</p>
                <p className="text-[#929292] text-[10px] mt-0.5">Black `#080808` + Redline Accent</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#B5121B] shadow-[0_0_8px_#B5121B]" />
            </div>

            <div className="p-4 rounded-xl bg-[#080808] border border-[#292929] flex items-center justify-between opacity-50">
              <div>
                <p className="font-bold text-[#929292]">High Contrast Carbon</p>
                <p className="text-[#929292] text-[10px] mt-0.5">Monochrome Metallic</p>
              </div>
              <span className="text-[10px] font-mono text-[#929292]">DEFAULT</span>
            </div>
          </div>

          <div className="pt-2 space-y-2 text-xs">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={currentSettings.appearance.reducedMotion}
                onChange={(e) =>
                  setCurrentSettings({
                    ...currentSettings,
                    appearance: { ...currentSettings.appearance, reducedMotion: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-[#B5121B] rounded cursor-pointer"
              />
              <span className="text-[#F5F5F5]">Reduce motion and particle effects</span>
            </label>
          </div>
        </div>

        {/* Section 3: Notifications */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <Bell className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Telemetry Notifications
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#080808] border border-[#292929] cursor-pointer">
              <div>
                <p className="font-semibold text-[#F5F5F5]">Instant 90%+ Match Job Alerts</p>
                <p className="text-[#929292] text-[11px]">Notify when high-match jobs enter the pipeline</p>
              </div>
              <input
                type="checkbox"
                checked={currentSettings.notifications.instantJobAlerts}
                onChange={(e) =>
                  setCurrentSettings({
                    ...currentSettings,
                    notifications: {
                      ...currentSettings.notifications,
                      instantJobAlerts: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 accent-[#B5121B] rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#080808] border border-[#292929] cursor-pointer">
              <div>
                <p className="font-semibold text-[#F5F5F5]">Application Stage Changes</p>
                <p className="text-[#929292] text-[11px]">Alerts on interview updates and offer reviews</p>
              </div>
              <input
                type="checkbox"
                checked={currentSettings.notifications.applicationStageChange}
                onChange={(e) =>
                  setCurrentSettings({
                    ...currentSettings,
                    notifications: {
                      ...currentSettings.notifications,
                      applicationStageChange: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 accent-[#B5121B] rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-[#080808] border border-[#292929] cursor-pointer">
              <div>
                <p className="font-semibold text-[#F5F5F5]">Weekly Career Telemetry Digest</p>
                <p className="text-[#929292] text-[11px]">Aggregated compensation and market summary</p>
              </div>
              <input
                type="checkbox"
                checked={currentSettings.notifications.weeklyCareerDigest}
                onChange={(e) =>
                  setCurrentSettings({
                    ...currentSettings,
                    notifications: {
                      ...currentSettings.notifications,
                      weeklyCareerDigest: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 accent-[#B5121B] rounded"
              />
            </label>
          </div>
        </div>

        {/* Section 4: Data & Privacy */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <Download className="w-4 h-4 text-[#35C759]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Data Management &amp; Privacy
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleExportData}
              leftIcon={<Download className="w-4 h-4" />}
            >
              Export JSON Telemetry Data
            </Button>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end gap-3 pt-4 border-t border-[#292929]">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSaving}
            className="px-8 font-bold uppercase tracking-wider font-mono text-sm"
          >
            SAVE ALL SETTINGS
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
