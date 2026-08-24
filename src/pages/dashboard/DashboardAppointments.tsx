import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, RefreshCw, User, Phone, Mail, Plus } from 'lucide-react';

interface DashboardAppointmentsProps {
  onNavigate: (path: string) => void;
}

export const DashboardAppointments: React.FC<DashboardAppointmentsProps> = ({ onNavigate }) => {
  const { appointments, cancelAppointment, rescheduleAppointment, openScheduleModal } = useApp();
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Completed' | 'Cancelled'>('All');
  const [rescheduleModalId, setRescheduleModalId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('11:00 AM');

  const filteredAppointments = appointments.filter(a => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rescheduleModalId && newDate) {
      rescheduleAppointment(rescheduleModalId, newDate, newTime);
      setRescheduleModalId(null);
      setNewDate('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
            Operational Schedule
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
            Private Showing Appointments
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
            Manage scheduled property viewings, virtual architectural tours, and client consultations.
          </p>
        </div>

        <button
          onClick={() => openScheduleModal()}
          className="px-5 py-2.5 bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#5A5A40] transition-colors rounded-none flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-[#FAF9F5]" />
          <span>Book Private Tour</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
        {(['All', 'Upcoming', 'Completed', 'Cancelled'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
              filter === tab
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-white text-[#1A1A1A]/60 hover:text-[#1A1A1A] border border-[#1A1A1A]/10'
            }`}
          >
            {tab} ({tab === 'All' ? appointments.length : appointments.filter(a => a.status === tab).length})
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAppointments.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center border border-[#1A1A1A]/10">
            <p className="text-xs text-[#1A1A1A]/60">No appointments recorded under this filter status.</p>
          </div>
        ) : (
          filteredAppointments.map(apt => (
            <div
              key={apt.id}
              className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                    apt.status === 'Upcoming' ? 'bg-[#5A5A40] text-white' :
                    apt.status === 'Completed' ? 'bg-[#E5E1DA] text-[#1A1A1A]' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {apt.status}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#5A5A40]">
                    {apt.type}
                  </span>
                </div>

                <h3 className="font-serif text-lg text-[#1A1A1A] font-medium" style={{ fontFamily: 'Georgia, serif' }}>
                  {apt.propertyName}
                </h3>

                <div className="mt-3 space-y-1.5 text-xs text-[#1A1A1A]/70">
                  <div className="flex items-center gap-2 text-[#1A1A1A]">
                    <Calendar className="w-3.5 h-3.5 text-[#5A5A40]" />
                    <span className="font-medium">{apt.date}</span>
                    <span className="text-[#1A1A1A]/40">·</span>
                    <Clock className="w-3.5 h-3.5 text-[#5A5A40]" />
                    <span className="font-medium">{apt.time}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-[#1A1A1A]/5 text-[#1A1A1A]">
                    <User className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                    <span>{apt.userName}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                    <span>{apt.userEmail}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                    <span>{apt.userPhone}</span>
                  </div>
                </div>

                {apt.notes && (
                  <div className="mt-3 p-2.5 bg-[#F5F2ED] text-[11px] text-[#1A1A1A]/80 italic">
                    "{apt.notes}"
                  </div>
                )}
              </div>

              {apt.status === 'Upcoming' && (
                <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setRescheduleModalId(apt.id);
                      setNewDate(apt.date);
                      setNewTime(apt.time);
                    }}
                    className="flex-1 py-2 text-[10px] uppercase font-bold tracking-wider bg-[#F5F2ED] text-[#1A1A1A] hover:bg-[#E5E1DA] transition-colors text-center"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => cancelAppointment(apt.id)}
                    className="px-3 py-2 text-[10px] uppercase font-bold tracking-wider text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Reschedule Modal */}
      {rescheduleModalId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-8 max-w-md w-full border-l-4 border-[#5A5A40] shadow-2xl space-y-5">
            <h3 className="font-serif text-2xl text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
              Reschedule Showing Appointment
            </h3>

            <form onSubmit={handleRescheduleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                  Select New Date *
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                  Preferred Time Slot *
                </label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                >
                  <option value="10:00 AM">10:00 AM — Morning Light</option>
                  <option value="11:30 AM">11:30 AM — Midday Advisory</option>
                  <option value="02:30 PM">02:30 PM — Afternoon</option>
                  <option value="04:30 PM">04:30 PM — Sunset Showing</option>
                  <option value="06:00 PM">06:00 PM — Twilight View</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#1A1A1A]/10">
                <button
                  type="button"
                  onClick={() => setRescheduleModalId(null)}
                  className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Confirm New Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
