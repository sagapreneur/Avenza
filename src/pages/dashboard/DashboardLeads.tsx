import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CRMLead } from '../../types';
import { Search, Plus, Filter, Phone, Mail, Clock, Calendar, CheckCircle2, ChevronRight, UserCheck, MessageSquare, AlertCircle } from 'lucide-react';

interface DashboardLeadsProps {
  onNavigate: (path: string) => void;
}

export const DashboardLeads: React.FC<DashboardLeadsProps> = ({ onNavigate }) => {
  const { leads, updateLeadStatus, updateLeadNotes, addLead, openScheduleModal } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<CRMLead | null>(leads[0] || null);
  const [noteInput, setNoteInput] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Lead Form
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newProperty, setNewProperty] = useState('The Cedar House, Pune');
  const [newBudget, setNewBudget] = useState('₹3.00 Cr');
  const [newNotes, setNewNotes] = useState('');

  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.propertyInterest.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSaveNotes = (leadId: string) => {
    if (!noteInput.trim()) return;
    const currentNotes = selectedLead?.notes ? `${selectedLead.notes}\n• ${noteInput}` : noteInput;
    updateLeadNotes(leadId, currentNotes);
    setNoteInput('');
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: newName,
      email: newEmail,
      phone: newPhone,
      propertyInterest: newProperty,
      budget: newBudget,
      source: 'Website Enquiry',
      status: 'New Lead',
      assignedAgent: 'Rhea Malhotra',
      notes: newNotes || 'Direct client consultation requested.'
    });
    setShowAddModal(false);
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewNotes('');
  };

  const statuses: CRMLead['status'][] = ['New Lead', 'Contacted', 'Viewing Scheduled', 'Negotiation', 'Closed / Acquired', 'Archived'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
            Client Relationship Management
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
            Private Client & Buyer Pipeline
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
            Track inquiries, manage confidential showings, and record advisory notes.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#5A5A40] transition-colors rounded-none flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-[#FAF9F5]" />
          <span>+ Register New Client</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 border-l-4 border-[#5A5A40] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#1A1A1A]/40 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by client name, email, or property..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 pl-9 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
          />
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setStatusFilter('All')}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
              statusFilter === 'All' ? 'bg-[#1A1A1A] text-white' : 'bg-[#F5F2ED] text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
            }`}
          >
            All ({leads.length})
          </button>
          {statuses.map(st => {
            const count = leads.filter(l => l.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  statusFilter === st ? 'bg-[#5A5A40] text-white' : 'bg-[#F5F2ED] text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split View: Lead List & Lead Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Leads Table / Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filteredLeads.length === 0 ? (
            <div className="bg-white p-12 text-center border border-[#1A1A1A]/10">
              <p className="text-xs text-[#1A1A1A]/60">No client leads matching the active filter.</p>
            </div>
          ) : (
            filteredLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-5 bg-white border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#5A5A40] shadow-md ring-1 ring-[#5A5A40]'
                      : 'border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-sm text-[#1A1A1A]">{lead.name}</h3>
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#F5F2ED] text-[#5A5A40] border border-[#5A5A40]/30">
                          {lead.status}
                        </span>
                      </div>
                      <div className="text-xs text-[#1A1A1A]/70 mt-1 font-medium">
                        Interest: {lead.propertyInterest}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-[#1A1A1A]">{lead.budget}</div>
                      <div className="text-[10px] text-[#1A1A1A]/40 mt-0.5">Budget Guide</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#1A1A1A]/5 text-[11px] text-[#1A1A1A]/60">
                    <div className="truncate">Email: {lead.email}</div>
                    <div>Phone: {lead.phone}</div>
                    <div className="text-right sm:text-left text-[#5A5A40] font-medium">Advisor: {lead.assignedAgent}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Lead Record Detail */}
        {selectedLead && (
          <div className="lg:col-span-5 bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm space-y-6">
            <div className="flex items-start justify-between border-b border-[#1A1A1A]/10 pb-4">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#5A5A40]">
                  Client Dossier Ref: {selectedLead.id}
                </span>
                <h2 className="font-serif text-2xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
                  {selectedLead.name}
                </h2>
                <p className="text-xs text-[#1A1A1A]/60 mt-0.5">{selectedLead.source}</p>
              </div>

              <select
                value={selectedLead.status}
                onChange={(e) => {
                  updateLeadStatus(selectedLead.id, e.target.value as any);
                  setSelectedLead(prev => prev ? { ...prev, status: e.target.value as any } : null);
                }}
                className="bg-[#F5F2ED] border border-[#1A1A1A]/15 text-xs font-semibold text-[#1A1A1A] px-2.5 py-1.5 focus:outline-none focus:border-[#5A5A40]"
              >
                {statuses.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Quick Contacts */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-[#F5F2ED]">
                <div className="flex items-center gap-2 text-[#1A1A1A]">
                  <Mail className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>{selectedLead.email}</span>
                </div>
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] hover:underline"
                >
                  Write Email
                </a>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-[#F5F2ED]">
                <div className="flex items-center gap-2 text-[#1A1A1A]">
                  <Phone className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>{selectedLead.phone}</span>
                </div>
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] hover:underline"
                >
                  Place Call
                </a>
              </div>
            </div>

            {/* Property Interest */}
            <div className="p-4 bg-[#F5F2ED] border-l-2 border-[#5A5A40] space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold block">
                Target Property Acquisition
              </span>
              <div className="text-sm font-semibold text-[#1A1A1A]">{selectedLead.propertyInterest}</div>
              <div className="flex items-center justify-between text-xs text-[#1A1A1A]/70 pt-1">
                <span>Budget: <strong className="text-[#1A1A1A]">{selectedLead.budget}</strong></span>
                <span>Advisor: <strong className="text-[#5A5A40]">{selectedLead.assignedAgent}</strong></span>
              </div>
            </div>

            {/* Advisory Notes */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#1A1A1A]">
                  Advisory Notes & Meeting Logs
                </span>
                <span className="text-[10px] text-[#1A1A1A]/40">Last contact: {selectedLead.lastContactDate}</span>
              </div>

              <div className="p-3 bg-[#F5F2ED] border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/80 whitespace-pre-line leading-relaxed max-h-40 overflow-y-auto">
                {selectedLead.notes || 'No confidential notes recorded yet.'}
              </div>

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Append observation or showing notes..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveNotes(selectedLead.id);
                  }}
                  className="flex-1 bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-1.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                />
                <button
                  type="button"
                  onClick={() => handleSaveNotes(selectedLead.id)}
                  className="px-4 py-1.5 bg-[#5A5A40] hover:bg-[#4A4A30] text-white text-[10px] uppercase tracking-wider font-bold transition-colors"
                >
                  Append
                </button>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-[#1A1A1A]/10 flex gap-2">
              <button
                onClick={() => openScheduleModal()}
                className="flex-1 py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#5A5A40] transition-colors text-center"
              >
                Schedule Private Tour
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Client Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-8 max-w-lg w-full border-l-4 border-[#5A5A40] shadow-2xl space-y-5">
            <h3 className="font-serif text-2xl text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
              Register Private Client / Lead
            </h3>

            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              <div>
                <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                  Full Client Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rohini Singhal"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@domain.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                    Phone Contact
                  </label>
                  <input
                    type="text"
                    placeholder="+91 98000 00000"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                    Property Interest
                  </label>
                  <input
                    type="text"
                    value={newProperty}
                    onChange={(e) => setNewProperty(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                    Target Budget
                  </label>
                  <input
                    type="text"
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider font-bold text-[#1A1A1A]/60 mb-1">
                  Advisory Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Requirement details, family preferences, preferred showing dates..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 p-3 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#1A1A1A]/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Register Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
