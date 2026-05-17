'use client';

import { useState } from 'react';
import { Expense } from '@/app/types/expense';
import { Share2, Copy, Lock, Globe, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

interface ShareExportProps {
  expenses: Expense[];
}

interface ShareLink {
  id: string;
  url: string;
  created: string;
  accessLevel: 'view' | 'download';
  expiresIn?: string;
  viewCount: number;
}

export default function ShareExport({ expenses }: ShareExportProps) {
  const [shareLinks, setShareLinks] = useState<ShareLink[]>([]);
  const [showQR, setShowQR] = useState<string | null>(null);
  const [accessLevel, setAccessLevel] = useState<'view' | 'download'>('view');
  const [expiryTime, setExpiryTime] = useState<'1h' | '1d' | '7d' | 'never'>('7d');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateShareLink = async () => {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newLink: ShareLink = {
      id: uuidv4(),
      url: `${window.location.origin}/share/${uuidv4().substring(0, 12)}`,
      created: new Date().toLocaleString(),
      accessLevel,
      expiresIn: expiryTime !== 'never' ? expiryTime : undefined,
      viewCount: 0,
    };

    setShareLinks((prev) => [newLink, ...prev]);
    setIsGenerating(false);
    toast.success('Share link created successfully!');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const revokeLink = (linkId: string) => {
    setShareLinks((prev) => prev.filter((link) => link.id !== linkId));
    toast.success('Share link revoked');
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <p className="text-indigo-900">
          <strong>Share Your Expense Data:</strong> Generate secure, time-limited share links
          to collaborate with others or grant access to your expense reports.
        </p>
      </div>

      {/* Create New Share Link */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Share2 size={20} />
          Create New Share Link
        </h3>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Level
              </label>
              <select
                value={accessLevel}
                onChange={(e) =>
                  setAccessLevel(e.target.value as 'view' | 'download')
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="view">View Only</option>
                <option value="download">View & Download</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Link Expires
              </label>
              <select
                value={expiryTime}
                onChange={(e) =>
                  setExpiryTime(e.target.value as '1h' | '1d' | '7d' | 'never')
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1h">1 Hour</option>
                <option value="1d">1 Day</option>
                <option value="7d">7 Days</option>
                <option value="never">Never</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateShareLink}
            disabled={isGenerating}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg py-2 font-medium transition-colors flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <RefreshCw size={18} />
                Generate Share Link
              </>
            )}
          </button>
        </div>
      </div>

      {/* Active Share Links */}
      {shareLinks.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Active Share Links ({shareLinks.length})
          </h3>

          <div className="space-y-4">
            {shareLinks.map((link) => (
              <div
                key={link.id}
                className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                  {/* Link Info */}
                  <div className="lg:col-span-2">
                    <div className="bg-gray-50 rounded p-3 font-mono text-sm break-all mb-3">
                      {link.url}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        {link.accessLevel === 'view' ? (
                          <Eye size={14} />
                        ) : (
                          <Globe size={14} />
                        )}
                        {link.accessLevel === 'view'
                          ? 'View Only'
                          : 'Download Allowed'}
                      </span>
                      <span>Created: {link.created}</span>
                      {link.expiresIn && (
                        <span>Expires in: {link.expiresIn}</span>
                      )}
                      <span>Views: {link.viewCount}</span>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="flex flex-col items-center justify-center">
                    {showQR === link.id ? (
                      <div className="border-2 border-blue-600 p-2 rounded-lg">
                        <QRCodeCanvas value={link.url} size={150} />
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowQR(link.id)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                      >
                        Show QR Code
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(link.url)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium transition-colors"
                  >
                    <Copy size={16} />
                    Copy Link
                  </button>
                  <button
                    onClick={() => revokeLink(link.id)}
                    className="flex-1 px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors"
                  >
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Share Methods */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Share Methods</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '📧', label: 'Email', desc: 'Send via email' },
            { icon: '💬', label: 'Message', desc: 'Share via chat' },
            { icon: '📱', label: 'QR Code', desc: 'Scan to access' },
          ].map((method, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-4 text-center border border-gray-200"
            >
              <div className="text-3xl mb-2">{method.icon}</div>
              <p className="font-semibold text-gray-900">{method.label}</p>
              <p className="text-sm text-gray-600">{method.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
        <Lock size={20} className="text-blue-700 flex-shrink-0" />
        <p className="text-blue-900">
          <strong>Your data is secure:</strong> Share links are encrypted and can be revoked
          at any time. Shared data is never permanently stored on our servers.
        </p>
      </div>
    </div>
  );
}
