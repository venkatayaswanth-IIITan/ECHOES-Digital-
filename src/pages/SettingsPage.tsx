import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings as SettingsIcon, 
  User, 
  ShieldCheck, 
  Lock, 
  Bell, 
  DownloadCloud, 
  Trash2, 
  Check, 
  Sparkles, 
  Eye, 
  Database 
} from 'lucide-react';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, exportAllData, resetToDefaultData } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'privacy' | 'security' | 'data'>('privacy');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
          <SettingsIcon className="w-4 h-4" />
          <span>System & Preferences</span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
          Vault Settings
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Configure privacy disclosures, familial access controls, notifications, and data sovereignty.
        </p>
      </div>

      {/* Tabs Header */}
      <div className="flex items-center gap-2 border-b border-stone-200 dark:border-stone-800 pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('privacy')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'privacy'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Privacy & AI Disclosures</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'profile'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Archivist Profile</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'security'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Security & Access</span>
        </button>

        <button
          onClick={() => setActiveTab('data')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'data'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>Data Sovereignty & Export</span>
        </button>
      </div>

      {/* TAB 1: Privacy & AI Disclosures */}
      {activeTab === 'privacy' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-6">
            <div>
              <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                Ethical AI Simulation Disclosures
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Configure transparency badges and strict simulation disclaimers throughout chat and voice studios.
              </p>
            </div>

            <div className="space-y-4">
              {/* Toggle 1 */}
              <label className="flex items-center justify-between p-4 rounded-2xl bg-sand-50/70 dark:bg-stone-800/70 border border-sand-200/80 dark:border-stone-700 cursor-pointer">
                <div>
                  <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    Always Display AI Simulation Disclaimers
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Ensures all conversation headers clearly state that replies are simulations grounded in memories.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.aiDisclosureEnabled}
                  onChange={(e) => updateSettings({ aiDisclosureEnabled: e.target.checked })}
                  className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                />
              </label>

              {/* Toggle 2 */}
              <label className="flex items-center justify-between p-4 rounded-2xl bg-sand-50/70 dark:bg-stone-800/70 border border-sand-200/80 dark:border-stone-700 cursor-pointer">
                <div>
                  <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    Strict Neural Voice Synthesis Notice
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Attaches simulated audio notifications before speech playback.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.strictSimulationDisclaimer}
                  onChange={(e) => updateSettings({ strictSimulationDisclaimer: e.target.checked })}
                  className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                />
              </label>

              {/* Memory Visibility */}
              <div className="p-4 rounded-2xl bg-sand-50/70 dark:bg-stone-800/70 border border-sand-200/80 dark:border-stone-700">
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 mb-1">
                  Default Memory Visibility Level
                </h4>
                <select
                  value={settings.memoryVisibility}
                  onChange={(e) => updateSettings({ memoryVisibility: e.target.value as any })}
                  className="w-full mt-1.5 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-800 dark:text-stone-200"
                >
                  <option value="family_only">Restricted to Family Circle Only</option>
                  <option value="private">Private (Only Account Owner)</option>
                  <option value="link_shared">Accessible via Encrypted Direct Share Links</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Archivist Profile */}
      {activeTab === 'profile' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-6">
          <div>
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
              Archivist Identity
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Your name and contact details used for memorial ownership and audit records.
            </p>
          </div>

          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) => updateSettings({ name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => updateSettings({ email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Security & Access */}
      {activeTab === 'security' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-6">
          <div>
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
              Security & Encryption Status
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Cryptographic safeguards guarding personal family media.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <span className="font-bold text-stone-900 dark:text-stone-100 block">
                  AES-256 Memory Partition Active
                </span>
                <span className="text-stone-600 dark:text-stone-400 text-[11px]">
                  All photographs, audio transcripts, and embeddings are client-isolated.
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-bold text-[10px]">
              Active
            </span>
          </div>

          <label className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 cursor-pointer">
            <div>
              <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                Two-Factor Vault Verification
              </h4>
              <p className="text-[11px] text-stone-500">
                Require biometric or SMS verification before granting access to sensitive recordings.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.twoFactorEnabled}
              onChange={(e) => updateSettings({ twoFactorEnabled: e.target.checked })}
              className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
            />
          </label>
        </div>
      )}

      {/* TAB 4: Data Sovereignty & Export */}
      {activeTab === 'data' && (
        <div className="space-y-6">
          {/* Export card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                  Export Memory Archive
                </h3>
                <p className="text-xs text-stone-500 mt-1 max-w-lg">
                  Download a complete portable JSON archive containing all personas, memories, audio references, timeline events, stories, and family permissions.
                </p>
              </div>

              <button
                onClick={exportAllData}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95 shrink-0"
              >
                <DownloadCloud className="w-4 h-4" />
                <span>Export Data (.JSON)</span>
              </button>
            </div>
          </div>

          {/* Destructive Reset Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-rose-900 dark:text-rose-200">
                  Reset Demo Archive Data
                </h3>
                <p className="text-xs text-rose-700 dark:text-rose-300/80 mt-1 max-w-lg">
                  Reset local storage and restore default fictional personas (Arun, Clara, Julian) and original memory vault.
                </p>
              </div>

              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all active:scale-95 self-start sm:self-auto shrink-0"
              >
                <Trash2 className="w-4 h-4" />
                <span>Reset to Defaults</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showResetConfirm}
        title="Reset Archive to Default State"
        message="Are you sure you want to reset all local changes and restore the default demo memory records?"
        confirmLabel="Reset Archive"
        isDestructive={true}
        onConfirm={resetToDefaultData}
        onCancel={() => setShowResetConfirm(false)}
      />

    </div>
  );
};
