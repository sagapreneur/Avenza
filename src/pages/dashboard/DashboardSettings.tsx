import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Bell, Key, User, Globe, Save } from 'lucide-react';

interface DashboardSettingsProps {
  onNavigate: (path: string) => void;
}

export const DashboardSettings: React.FC<DashboardSettingsProps> = ({ onNavigate }) => {
  const { currentAgent, addToast } = useApp();
  const [name, setName] = useState(currentAgent.name);
  const [email, setEmail] = useState(currentAgent.email);
  const [phone, setPhone] = useState(currentAgent.phone);
  const [title, setTitle] = useState(currentAgent.title);
  const [notifications, setNotifications] = useState(true);
  const [instantSms, setInstantSms] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Profile Updated', 'Advisory profile and credentials have been updated.');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
          System & Profile Preferences
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
          Advisor Console Configuration
        </h1>
        <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
          Manage your luxury real estate advisor profile, notification alerts, and security settings.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white p-6 sm:p-8 border-l-4 border-[#5A5A40] shadow-sm space-y-6">
          <h2 className="font-serif text-xl text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
            Advisor Public Profile
          </h2>

          <div className="flex items-center gap-5">
            <img
              src={currentAgent.avatar}
              alt={currentAgent.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#5A5A40]"
            />
            <div>
              <div className="text-sm font-semibold text-[#1A1A1A]">{currentAgent.name}</div>
              <div className="text-xs text-[#5A5A40] font-medium">{currentAgent.title}</div>
              <div className="text-[10px] text-[#1A1A1A]/50 mt-0.5">Licensed Luxury Real Estate Practitioner</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                Professional Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                Direct Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                Private Advisory Line
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>
          </div>
        </div>

        {/* Notifications Card */}
        <div className="bg-white p-6 sm:p-8 border-l-4 border-[#1A1A1A] shadow-sm space-y-4">
          <h2 className="font-serif text-xl text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
            Inquiry & Tour Dispatch Alerts
          </h2>

          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="accent-[#5A5A40] w-4 h-4"
              />
              <span className="text-[#1A1A1A] font-medium">Instant email dispatch when a new private tour is scheduled</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={instantSms}
                onChange={(e) => setInstantSms(e.target.checked)}
                className="accent-[#5A5A40] w-4 h-4"
              />
              <span className="text-[#1A1A1A] font-medium">SMS notifications for high-budget VIP inquiries (&gt; ₹5.0 Cr)</span>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
