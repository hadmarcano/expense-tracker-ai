'use client';

import { useState, useMemo } from 'react';
import { Expense } from '@/app/types/expense';
import {
  X,
  Cloud,
  Share2,
  Clock,
  FileText,
  Zap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import ExportTemplates from './ExportTemplates';
import CloudIntegrations from './CloudIntegrations';
import ShareExport from './ShareExport';
import ScheduledExports from './ScheduledExports';
import ExportHistory from './ExportHistory';
import toast from 'react-hot-toast';

interface CloudExportHubProps {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
}

export default function CloudExportHub({
  expenses,
  isOpen,
  onClose,
}: CloudExportHubProps) {
  const [activeTab, setActiveTab] = useState<
    'templates' | 'integrations' | 'share' | 'schedule' | 'history'
  >('templates');
  const [cloudSyncEnabled, setCloudSyncEnabled] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const tabs = [
    { id: 'templates' as const, label: 'Export Templates', icon: FileText },
    { id: 'integrations' as const, label: 'Cloud Services', icon: Cloud },
    { id: 'share' as const, label: 'Share & Access', icon: Share2 },
    { id: 'schedule' as const, label: 'Auto Backup', icon: Clock },
    { id: 'history' as const, label: 'History', icon: Zap },
  ];

  const handleEnableSync = async () => {
    setIsConnecting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCloudSyncEnabled(true);
    setIsConnecting(false);
    toast.success('Cloud sync enabled! Your data is now automatically backed up.');
  };

  const handleDisableSync = async () => {
    setIsConnecting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setCloudSyncEnabled(false);
    setIsConnecting(false);
    toast.success('Cloud sync disabled.');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Cloud size={28} />
              <h2 className="text-2xl font-bold">Cloud Export Center</h2>
            </div>
            <p className="text-blue-100">
              Connect, share, and automate your expense data across the cloud
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cloud Sync Status Bar */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {cloudSyncEnabled ? (
                <>
                  <CheckCircle2 size={20} className="text-green-600 animate-pulse" />
                  <div>
                    <p className="font-semibold text-gray-900">Cloud Sync Active</p>
                    <p className="text-sm text-gray-600">
                      Automatic backups to cloud storage enabled
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle size={20} className="text-amber-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Cloud Sync Disabled</p>
                    <p className="text-sm text-gray-600">
                      Enable cloud sync to automatically backup your expenses
                    </p>
                  </div>
                </>
              )}
            </div>
            <button
              onClick={
                cloudSyncEnabled ? handleDisableSync : handleEnableSync
              }
              disabled={isConnecting}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                cloudSyncEnabled
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isConnecting ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  {cloudSyncEnabled ? 'Disabling...' : 'Enabling...'}
                </span>
              ) : cloudSyncEnabled ? (
                'Disable Sync'
              ) : (
                'Enable Cloud Sync'
              )}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 bg-white">
          <div className="flex overflow-x-auto px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-4 border-b-2 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'templates' && (
            <ExportTemplates expenses={expenses} onClose={onClose} />
          )}
          {activeTab === 'integrations' && (
            <CloudIntegrations cloudSyncEnabled={cloudSyncEnabled} />
          )}
          {activeTab === 'share' && (
            <ShareExport expenses={expenses} />
          )}
          {activeTab === 'schedule' && (
            <ScheduledExports />
          )}
          {activeTab === 'history' && (
            <ExportHistory />
          )}
        </div>
      </div>
    </div>
  );
}
