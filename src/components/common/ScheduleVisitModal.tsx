import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, Clock, MapPin, CheckCircle2, ShieldCheck, Video, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ScheduleVisitModal: React.FC = () => {
  const { scheduleModalProperty, closeScheduleModal, addAppointment, agents } = useApp();

  const [formData, setFormData] = useState({
    name: 'Alex DeSouza',
    email: 'alex.desouza@example.com',
    phone: '+91 98200 99881',
    date: '2026-08-29',
    time: '11:00 AM',
    tourType: 'In-Person Private Tour' as const,
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!scheduleModalProperty) return null;

  const assignedAgent = agents.find(a => a.id === scheduleModalProperty.agentId) || agents[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      addAppointment({
        propertyId: scheduleModalProperty.id,
        propertyName: scheduleModalProperty.name,
        propertyLocation: `${scheduleModalProperty.location.neighborhood}, ${scheduleModalProperty.location.city}`,
        propertyImage: scheduleModalProperty.heroImage,
        agentId: assignedAgent.id,
        agentName: assignedAgent.name,
        agentAvatar: assignedAgent.avatar,
        userName: formData.name,
        userEmail: formData.email,
        userPhone: formData.phone,
        date: formData.date,
        time: formData.time,
        type: formData.tourType,
        status: 'Upcoming',
        notes: formData.notes
      });
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    closeScheduleModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative w-full max-w-2xl bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-[#18191B] text-[#FAF9F5] p-6 flex items-start justify-between">
            <div>
              <span className="text-[11px] font-semibold tracking-widest text-[#B79D7D] uppercase">
                Private Viewing Protocol
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-[#FAF9F5] mt-1">
                Schedule Private Residence Tour
              </h3>
              <p className="text-xs text-[#A8ABB7] mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B79D7D]" />
                {scheduleModalProperty.name} — {scheduleModalProperty.location.neighborhood}, {scheduleModalProperty.location.city}
              </p>
            </div>
            <button
              onClick={handleModalClose}
              className="text-[#9B9DA8] hover:text-[#FAF9F5] bg-white/5 hover:bg-white/10 rounded-full p-2 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {isSuccess ? (
            <div className="p-8 sm:p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-[#EBF1ED] border border-[#2C4334]/20 flex items-center justify-center mx-auto mb-5 text-[#203126]">
                <CheckCircle2 className="w-8 h-8 text-[#2C4334]" />
              </div>
              <h4 className="font-serif text-2xl text-[#18191B] font-light">
                Viewing Reserved & Confirmed
              </h4>
              <p className="text-sm text-[#5B5D68] max-w-md mx-auto mt-2 leading-relaxed">
                Your private architectural tour for <strong className="text-[#18191B] font-medium">{scheduleModalProperty.name}</strong> has been scheduled for <strong className="text-[#18191B] font-medium">{formData.date} at {formData.time}</strong>.
              </p>

              <div className="bg-[#F4F2EB] border border-[#E0DDD2] rounded-xl p-4 max-w-md mx-auto mt-6 flex items-center gap-4 text-left">
                <img
                  src={assignedAgent.avatar}
                  alt={assignedAgent.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#D0CCC0]"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[#846847] font-semibold tracking-wider uppercase">Host Advisor</div>
                  <div className="text-sm font-semibold text-[#18191B]">{assignedAgent.name}</div>
                  <div className="text-xs text-[#5B5D68]">{assignedAgent.phone}</div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={handleModalClose}
                  className="px-6 py-2.5 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-wider uppercase rounded-lg hover:bg-[#2C2D30] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
              {/* Tour Format Selection */}
              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-[#4B4D54] mb-2">
                  Tour Format
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, tourType: 'In-Person Private Tour' })}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${
                      formData.tourType === 'In-Person Private Tour'
                        ? 'border-[#18191B] bg-[#F4F2EB] text-[#18191B] shadow-sm ring-1 ring-[#18191B]'
                        : 'border-[#E0DDD2] bg-white text-[#5B5D68] hover:border-[#D0CCC0]'
                    }`}
                  >
                    <User className="w-5 h-5 text-[#846847] shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#18191B]">In-Person Private Tour</div>
                      <div className="text-[11px] text-[#71737D]">Guided on-site walkthrough</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, tourType: 'Virtual Video Walkthrough' })}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${
                      formData.tourType === 'Virtual Video Walkthrough'
                        ? 'border-[#18191B] bg-[#F4F2EB] text-[#18191B] shadow-sm ring-1 ring-[#18191B]'
                        : 'border-[#E0DDD2] bg-white text-[#5B5D68] hover:border-[#D0CCC0]'
                    }`}
                  >
                    <Video className="w-5 h-5 text-[#846847] shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#18191B]">Live 3D Walkthrough</div>
                      <div className="text-[11px] text-[#71737D]">Direct video with advisor</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-[#4B4D54] mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#846847]" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3.5 py-2.5 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B] focus:ring-1 focus:ring-[#18191B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-[#4B4D54] mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#846847]" />
                    Preferred Time
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3.5 py-2.5 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B] focus:ring-1 focus:ring-[#18191B]"
                  >
                    <option value="10:00 AM">10:00 AM (Morning light)</option>
                    <option value="11:30 AM">11:30 AM (Mid-day)</option>
                    <option value="02:30 PM">02:30 PM (Afternoon)</option>
                    <option value="04:30 PM">04:30 PM (Golden Hour / Sunset)</option>
                    <option value="06:00 PM">06:00 PM (Twilight Ambience)</option>
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#E0DDD2] rounded-xl px-3 py-2 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B]"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                  Specific Requests or Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Requesting structural blueprints, parking clearances, or specific architectural inquiries..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl p-3 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B] resize-none"
                />
              </div>

              {/* Security guarantee note */}
              <div className="flex items-center gap-2 text-xs text-[#71737D] bg-[#F4F2EB] p-3 rounded-xl border border-[#E0DDD2]">
                <ShieldCheck className="w-4 h-4 text-[#846847] shrink-0" />
                <span>Strict privacy guaranteed. Avenza operates strictly under non-disclosure protocols.</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleModalClose}
                  className="px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#4B4D54] hover:text-[#18191B] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-widest uppercase rounded-xl hover:bg-[#2C2D30] transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Confirming...</span>
                    </>
                  ) : (
                    <span>Confirm Private Tour</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
