'use client';

import { useState } from 'react';
import { Clock, Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface ScheduledExport {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string;
  format: 'csv' | 'json' | 'pdf';
  destination: string;
  active: boolean;
  lastRun?: string;
  nextRun: string;
}

export default function ScheduledExports() {
  const [schedules, setSchedules] = useState<ScheduledExport[]>([
    {
      id: '1',
      name: 'Weekly Backup',
      frequency: 'weekly',
      time: '09:00',
      format: 'csv',
      destination: 'Google Drive',
      active: true,
      lastRun: '2026-05-16 09:15',
      nextRun: '2026-05-23 09:00',
    },
  ]);

  const [showNewSchedule, setShowNewSchedule] = useState(false);
  const [newSchedule, setNewSchedule] = useState<{
    name: string;
    frequency: 'daily' | 'weekly' | 'monthly';
    time: string;
    format: 'csv' | 'json' | 'pdf';
    destination: string;
  }>({
    name: '',
    frequency: 'weekly',
    time: '09:00',
    format: 'csv',
    destination: 'Google Drive',
  });

  const handleAddSchedule = () => {
    if (!newSchedule.name.trim()) {
      toast.error('Please enter a schedule name');
      return;
    }

    const schedule: ScheduledExport = {
      id: Date.now().toString(),
      ...newSchedule,
      active: true,
      nextRun: '2026-05-23 09:00',
    };

    setSchedules((prev) => [schedule, ...prev]);
    setNewSchedule({
      name: '',
      frequency: 'weekly',
      time: '09:00',
      format: 'csv',
      destination: 'Google Drive',
    });
    setShowNewSchedule(false);
    toast.success('Schedule created successfully!');
  };

  const handleToggleSchedule = (id: string) => {
    setSchedules((prev) =>
      prev.map((schedule) =>
        schedule.id === id ? { ...schedule, active: !schedule.active } : schedule
      )
    );
    toast.success('Schedule updated');
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    toast.success('Schedule deleted');
  };

  const frequencyLabels = {
    daily: 'Every day',
    weekly: 'Every week',
    monthly: 'Every month',
  };

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <p className="text-orange-900">
          <strong>Automatic Backups:</strong> Set up recurring exports to automatically
          backup your expense data on a schedule. Choose frequency, time, and destination.
        </p>
      </div>

      {/* Add New Schedule */}
      {!showNewSchedule ? (
        <button
          onClick={() => setShowNewSchedule(true)}
          className="w-full border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors"
        >
          <Plus size={24} className="mx-auto text-blue-600 mb-2" />
          <p className="font-semibold text-gray-900">Create New Schedule</p>
          <p className="text-sm text-gray-600">Set up automatic recurring exports</p>
        </button>
      ) : (
        <div className="border-2 border-blue-500 rounded-lg p-6 bg-blue-50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Create Scheduled Export
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schedule Name
              </label>
              <input
                type="text"
                value={newSchedule.name}
                onChange={(e) =>
                  setNewSchedule({ ...newSchedule, name: e.target.value })
                }
                placeholder="e.g., Weekly Tax Backup"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frequency
                </label>
                <select
                  value={newSchedule.frequency}
                  onChange={(e) =>
                    setNewSchedule({
                      ...newSchedule,
                      frequency: e.target.value as 'daily' | 'weekly' | 'monthly',
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={newSchedule.time}
                  onChange={(e) =>
                    setNewSchedule({ ...newSchedule, time: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Format
                </label>
                <select
                  value={newSchedule.format}
                  onChange={(e) =>
                    setNewSchedule({
                      ...newSchedule,
                      format: e.target.value as 'csv' | 'json' | 'pdf',
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="csv">CSV</option>
                  <option value="json">JSON</option>
                  <option value="pdf">PDF</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destination
                </label>
                <select
                  value={newSchedule.destination}
                  onChange={(e) =>
                    setNewSchedule({
                      ...newSchedule,
                      destination: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Google Drive">Google Drive</option>
                  <option value="Dropbox">Dropbox</option>
                  <option value="OneDrive">OneDrive</option>
                  <option value="Email">Email</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAddSchedule}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-medium transition-colors"
              >
                Create Schedule
              </button>
              <button
                onClick={() => setShowNewSchedule(false)}
                className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Schedules */}
      {schedules.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900">
            Scheduled Exports ({schedules.length})
          </h3>

          {schedules.map((schedule) => (
            <div
              key={schedule.id}
              className={`border rounded-lg p-4 ${
                schedule.active
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-300 bg-gray-50 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2
                      size={18}
                      className={
                        schedule.active ? 'text-green-600' : 'text-gray-400'
                      }
                    />
                    <h4 className="font-bold text-gray-900">{schedule.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600">
                    {frequencyLabels[schedule.frequency]} at {schedule.time} •{' '}
                    {schedule.format.toUpperCase()} • {schedule.destination}
                  </p>
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={schedule.active}
                    onChange={() => handleToggleSchedule(schedule.id)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {schedule.active ? 'Active' : 'Paused'}
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap gap-2 mb-3 text-xs text-gray-600">
                {schedule.lastRun && (
                  <span>📅 Last run: {schedule.lastRun}</span>
                )}
                <span>⏭️ Next run: {schedule.nextRun}</span>
              </div>

              <button
                onClick={() => handleDeleteSchedule(schedule.id)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors"
              >
                <Trash2 size={16} />
                Delete Schedule
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <h3 className="font-bold text-gray-900 mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• Set daily exports to ensure your data is always backed up</li>
          <li>• Use different schedules for different formats (PDF for tax, CSV for sheets)</li>
          <li>• Enable cloud sync to get automatic backups to all connected services</li>
          <li>• Monitor next run times to ensure your backups stay on schedule</li>
        </ul>
      </div>
    </div>
  );
}
