import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Send, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const EnquiryModal: React.FC = () => {
  const { enquiryModalProperty, closeEnquiryModal, addEnquiry, agents } = useApp();

  const [formData, setFormData] = useState({
    name: 'Alex DeSouza',
    email: 'alex.desouza@example.com',
    phone: '+91 98200 99881',
    enquiryType: 'Buy' as const,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!enquiryModalProperty) return null;

  const assignedAgent = agents.find(a => a.id === enquiryModalProperty.agentId) || agents[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      addEnquiry({
        propertyId: enquiryModalProperty.id,
        propertyName: enquiryModalProperty.name,
        propertyImage: enquiryModalProperty.heroImage,
        agentId: assignedAgent.id,
        agentName: assignedAgent.name,
        userName: formData.name,
        userEmail: formData.email,
        userPhone: formData.phone,
        enquiryType: formData.enquiryType,
        message: formData.message || `Enquiring regarding pricing and title documents for ${enquiryModalProperty.name}.`,
        status: 'New',
        priority: 'High'
      });
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleModalClose = () => {
    setIsSuccess(false);
    closeEnquiryModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative w-full max-w-xl bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-[#18191B] text-[#FAF9F5] p-6 flex items-start justify-between">
            <div>
              <span className="text-[11px] font-semibold tracking-widest text-[#B79D7D] uppercase">
                Direct Property Enquiry
              </span>
              <h3 className="font-serif text-2xl font-light text-[#FAF9F5] mt-1">
                Enquire: {enquiryModalProperty.name}
              </h3>
              <p className="text-xs text-[#A8ABB7] mt-1">
                {enquiryModalProperty.location.neighborhood}, {enquiryModalProperty.location.city} · {enquiryModalProperty.priceDisplay}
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
            <div className="p-8 sm:p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EBF1ED] border border-[#2C4334]/20 flex items-center justify-center mx-auto mb-4 text-[#203126]">
                <CheckCircle2 className="w-7 h-7 text-[#2C4334]" />
              </div>
              <h4 className="font-serif text-2xl text-[#18191B] font-light">
                Enquiry Transmitted
              </h4>
              <p className="text-sm text-[#5B5D68] max-w-md mx-auto mt-2 leading-relaxed">
                Your dossier request for <strong className="text-[#18191B] font-medium">{enquiryModalProperty.name}</strong> has been assigned to <strong className="text-[#18191B] font-medium">{assignedAgent.name}</strong>. An advisor will contact you within 2 hours.
              </p>

              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleModalClose}
                  className="px-6 py-2.5 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-wider uppercase rounded-lg hover:bg-[#2C2D30] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              {/* Type Selection */}
              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase text-[#4B4D54] mb-2">
                  Transaction Objective
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Buy', 'Invest', 'Rent'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, enquiryType: type })}
                      className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-all ${
                        formData.enquiryType === type
                          ? 'border-[#18191B] bg-[#18191B] text-[#FAF9F5]'
                          : 'border-[#E0DDD2] bg-white text-[#5B5D68] hover:border-[#D0CCC0]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                    Your Name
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

              {/* Email */}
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

              {/* Message */}
              <div>
                <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#4B4D54] mb-1">
                  Message / Particulars
                </label>
                <textarea
                  rows={3}
                  placeholder={`Inquire about payment schedules, floor layout specifications, or tax advisory for ${enquiryModalProperty.name}...`}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-[#E0DDD2] rounded-xl p-3 text-sm text-[#18191B] focus:outline-none focus:border-[#18191B] resize-none"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#71737D] bg-[#F4F2EB] p-2.5 rounded-xl border border-[#E0DDD2]">
                <ShieldCheck className="w-4 h-4 text-[#846847] shrink-0" />
                <span>Strict confidentiality assured. Dispatched to {assignedAgent.name}.</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleModalClose}
                  className="px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#4B4D54] hover:text-[#18191B] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold tracking-widest uppercase rounded-xl hover:bg-[#2C2D30] transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Request</span>
                    </>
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
