'use client';

import { useState } from 'react';
import {
  Mail,
  Database,
  Cloud,
  Link2,
  CheckCircle2,
  Circle,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface CloudIntegrationsProps {
  cloudSyncEnabled: boolean;
}

interface Integration {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  connected: boolean;
  status: 'ready' | 'connecting' | 'error' | 'connected';
  lastSync?: string;
}

export default function CloudIntegrations({
  cloudSyncEnabled,
}: CloudIntegrationsProps) {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'google-sheets',
      name: 'Google Sheets',
      icon: <Database size={24} />,
      color: 'bg-green-100 text-green-700',
      description: 'Sync expenses to Google Sheets spreadsheets',
      connected: false,
      status: 'ready',
    },
    {
      id: 'email',
      name: 'Email',
      icon: <Mail size={24} />,
      color: 'bg-blue-100 text-blue-700',
      description: 'Receive expense reports via email',
      connected: false,
      status: 'ready',
    },
    {
      id: 'dropbox',
      name: 'Dropbox',
      icon: <Cloud size={24} />,
      color: 'bg-blue-100 text-blue-700',
      description: 'Automatically backup to Dropbox',
      connected: false,
      status: 'ready',
    },
    {
      id: 'onedrive',
      name: 'OneDrive',
      icon: <Cloud size={24} />,
      color: 'bg-blue-100 text-blue-700',
      description: 'Sync with Microsoft OneDrive',
      connected: false,
      status: 'ready',
    },
  ]);

  const handleConnect = async (integrationId: string) => {
    setIntegrations((prev) =>
      prev.map((int) =>
        int.id === integrationId ? { ...int, status: 'connecting' as const } : int
      )
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIntegrations((prev) =>
      prev.map((int) =>
        int.id === integrationId
          ? {
              ...int,
              status: 'connected' as const,
              connected: true,
              lastSync: new Date().toLocaleString(),
            }
          : int
      )
    );

    toast.success(
      `Successfully connected to ${integrations.find((i) => i.id === integrationId)?.name}!`
    );
  };

  const handleDisconnect = (integrationId: string) => {
    setIntegrations((prev) =>
      prev.map((int) =>
        int.id === integrationId
          ? { ...int, status: 'ready' as const, connected: false, lastSync: undefined }
          : int
      )
    );
    toast.success('Integration disconnected');
  };

  return (
    <div className="space-y-6">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-purple-900">
          <strong>Cloud Integrations:</strong> Connect your favorite cloud services to
          automatically backup and share your expense data. Once synced, your data stays
          in sync automatically.
        </p>
      </div>

      {!cloudSyncEnabled && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle size={20} className="text-amber-700 flex-shrink-0 mt-0.5" />
          <p className="text-amber-900">
            <strong>Cloud Sync is disabled.</strong> Enable cloud sync in the status bar
            above to activate automatic backups to connected services.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`inline-block ${integration.color} p-3 rounded-lg`}>
                {integration.icon}
              </div>
              {integration.connected ? (
                <CheckCircle2 size={20} className="text-green-600" />
              ) : (
                <Circle size={20} className="text-gray-300" />
              )}
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {integration.name}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{integration.description}</p>

            {integration.connected && integration.lastSync && (
              <p className="text-xs text-gray-500 mb-3">
                Last synced: {integration.lastSync}
              </p>
            )}

            <div className="flex gap-2">
              {integration.connected ? (
                <>
                  <button
                    onClick={() => handleDisconnect(integration.id)}
                    className="flex-1 px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 font-medium text-sm transition-colors"
                  >
                    Disconnect
                  </button>
                  <button className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2">
                    <ExternalLink size={14} />
                    Manage
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleConnect(integration.id)}
                  disabled={integration.status === 'connecting'}
                  className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {integration.status === 'connecting' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Link2 size={14} />
                      Connect
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Coming Soon</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Slack', 'Telegram', 'Notion', 'Zapier'].map((service) => (
            <div
              key={service}
              className="text-center p-4 border border-gray-300 rounded-lg text-gray-400"
            >
              <p className="font-medium text-sm">{service}</p>
              <p className="text-xs text-gray-400 mt-1">Coming soon</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
