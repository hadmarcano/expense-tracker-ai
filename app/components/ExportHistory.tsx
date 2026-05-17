'use client';

import { useState } from 'react';
import { Download, Trash2, Eye, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

interface ExportRecord {
  id: string;
  name: string;
  format: string;
  size: string;
  date: string;
  type: string;
  status: 'completed' | 'failed' | 'pending';
  recipients?: string;
}

export default function ExportHistory() {
  const [exports, setExports] = useState<ExportRecord[]>([
    {
      id: '1',
      name: 'Tax Report 2026',
      format: 'PDF',
      size: '2.4 MB',
      date: '2026-05-16 14:32',
      type: 'Tax Report',
      status: 'completed',
    },
    {
      id: '2',
      name: 'Monthly Summary May',
      format: 'CSV',
      size: '156 KB',
      date: '2026-05-15 09:00',
      type: 'Monthly Summary',
      status: 'completed',
      recipients: 'Google Sheets',
    },
    {
      id: '3',
      name: 'Category Analysis',
      format: 'JSON',
      size: '312 KB',
      date: '2026-05-14 16:45',
      type: 'Category Analysis',
      status: 'completed',
    },
  ]);

  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'failed'>('all');

  const filteredExports =
    filterStatus === 'all'
      ? exports
      : exports.filter((e) => e.status === filterStatus);

  const handleDownload = (exportId: string) => {
    toast.success('Download started!');
  };

  const handleDelete = (exportId: string) => {
    setExports((prev) => prev.filter((e) => e.id !== exportId));
    toast.success('Export deleted from history');
  };

  const statusColors = {
    completed: 'text-green-600 bg-green-50',
    failed: 'text-red-600 bg-red-50',
    pending: 'text-amber-600 bg-amber-50',
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p className="text-gray-700">
          <strong>Export History:</strong> View all previous exports and downloads. Manage
          your export records and re-download any file.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'completed', 'failed'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)} (
            {exports.filter((e) => status === 'all' || e.status === status).length})
          </button>
        ))}
      </div>

      {/* Export Records */}
      {filteredExports.length > 0 ? (
        <div className="space-y-3">
          {filteredExports.map((record) => (
            <div
              key={record.id}
              className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                statusColors[record.status]
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText size={18} />
                    <h4 className="font-bold text-gray-900">{record.name}</h4>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-white bg-opacity-70">
                      {record.format}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {record.type} • {record.size}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{record.date}</p>
                  {record.recipients && (
                    <p className="text-xs text-gray-600 mt-1">
                      📤 Sent to: {record.recipients}
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  {record.status === 'completed' && (
                    <>
                      <button
                        onClick={() => handleDownload(record.id)}
                        className="p-2 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                        title="Download"
                      >
                        <Download size={18} />
                      </button>
                      <button
                        className="p-2 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(record.id)}
                    className="p-2 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FileText size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-600">No exports found in history</p>
        </div>
      )}

      {/* Storage Usage */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <h3 className="font-bold text-gray-900 mb-4">Storage Usage</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Export Storage
              </span>
              <span className="text-sm font-bold text-gray-900">2.87 GB / 5 GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full"
                style={{ width: '57%' }}
              ></div>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            You have <strong>2.13 GB</strong> of storage remaining. Older exports can be
            deleted to free up space.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">{exports.length}</p>
          <p className="text-sm text-gray-600">Total Exports</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-green-600">
            {exports.filter((e) => e.status === 'completed').length}
          </p>
          <p className="text-sm text-gray-600">Successful</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">
            {exports.filter((e) => e.recipients).length}
          </p>
          <p className="text-sm text-gray-600">Shared</p>
        </div>
      </div>
    </div>
  );
}
