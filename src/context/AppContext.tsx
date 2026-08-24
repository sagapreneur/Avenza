import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, VisitAppointment, Enquiry, CRMLead, CRMMessage, Agent } from '../types';
import { propertiesData } from '../data/properties';
import { agentsData } from '../data/agents';
import { initialAppointmentsData } from '../data/appointments';
import { initialEnquiriesData, initialMessagesData } from '../data/messages';
import { leadsData } from '../data/leads';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  // Properties
  properties: Property[];
  savedPropertyIds: string[];
  toggleSaveProperty: (propertyId: string) => void;
  isPropertySaved: (propertyId: string) => boolean;
  
  // Appointments / Visits
  appointments: VisitAppointment[];
  addAppointment: (appointment: Omit<VisitAppointment, 'id' | 'createdAt'>) => void;
  cancelAppointment: (appointmentId: string) => void;
  rescheduleAppointment: (appointmentId: string, newDate: string, newTime: string) => void;
  
  // Enquiries
  enquiries: Enquiry[];
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'date'>) => void;
  
  // CRM Leads
  leads: CRMLead[];
  updateLeadStatus: (leadId: string, status: CRMLead['status']) => void;
  updateLeadNotes: (leadId: string, notes: string) => void;
  addLead: (lead: Omit<CRMLead, 'id' | 'lastContactDate'>) => void;
  
  // CRM Messages
  messages: CRMMessage[];
  sendReply: (messageId: string, text: string) => void;
  markAsRead: (messageId: string) => void;
  
  // Modals & Triggers
  scheduleModalProperty: Property | null;
  openScheduleModal: (property?: Property) => void;
  closeScheduleModal: () => void;
  
  enquiryModalProperty: Property | null;
  openEnquiryModal: (property?: Property) => void;
  closeEnquiryModal: () => void;
  
  // Toasts
  toasts: Toast[];
  addToast: (type: 'success' | 'info' | 'error', title: string, message: string) => void;
  removeToast: (id: string) => void;

  // Agents
  agents: Agent[];
  currentAgent: Agent;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_SAVED_KEY = 'avenza_saved_properties_v1';
const LOCAL_STORAGE_VISITS_KEY = 'avenza_scheduled_visits_v1';
const LOCAL_STORAGE_ENQUIRIES_KEY = 'avenza_user_enquiries_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Properties
  const [properties] = useState<Property[]>(propertiesData);
  const [agents] = useState<Agent[]>(agentsData);
  const currentAgent = agentsData[0]; // Rhea Malhotra

  // Saved Properties
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_SAVED_KEY);
      return stored ? JSON.parse(stored) : ['cedar-house-pune', 'aria-residences-mumbai'];
    } catch {
      return ['cedar-house-pune', 'aria-residences-mumbai'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_SAVED_KEY, JSON.stringify(savedPropertyIds));
    } catch {
      // ignore
    }
  }, [savedPropertyIds]);

  // Appointments
  const [appointments, setAppointments] = useState<VisitAppointment[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_VISITS_KEY);
      return stored ? JSON.parse(stored) : initialAppointmentsData;
    } catch {
      return initialAppointmentsData;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_VISITS_KEY, JSON.stringify(appointments));
    } catch {
      // ignore
    }
  }, [appointments]);

  // Enquiries
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_ENQUIRIES_KEY);
      return stored ? JSON.parse(stored) : initialEnquiriesData;
    } catch {
      return initialEnquiriesData;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ENQUIRIES_KEY, JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  // Leads & Messages for CRM
  const [leads, setLeads] = useState<CRMLead[]>(leadsData);
  const [messages, setMessages] = useState<CRMMessage[]>(initialMessagesData);

  // Modals
  const [scheduleModalProperty, setScheduleModalProperty] = useState<Property | null>(null);
  const [enquiryModalProperty, setEnquiryModalProperty] = useState<Property | null>(null);

  // Toast
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (type: 'success' | 'info' | 'error', title: string, message: string) => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleSaveProperty = (propertyId: string) => {
    const isSaved = savedPropertyIds.includes(propertyId);
    const prop = properties.find(p => p.id === propertyId);
    if (isSaved) {
      setSavedPropertyIds(prev => prev.filter(id => id !== propertyId));
      addToast('info', 'Removed from Saved', `${prop ? prop.name : 'Property'} has been removed.`);
    } else {
      setSavedPropertyIds(prev => [...prev, propertyId]);
      addToast('success', 'Property Saved', `${prop ? prop.name : 'Property'} added to your private portfolio.`);
    }
  };

  const isPropertySaved = (propertyId: string) => savedPropertyIds.includes(propertyId);

  const addAppointment = (item: Omit<VisitAppointment, 'id' | 'createdAt'>) => {
    const newAppointment: VisitAppointment = {
      ...item,
      id: 'visit-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAppointments(prev => [newAppointment, ...prev]);
    addToast('success', 'Visit Scheduled', `Your private tour for ${item.propertyName} on ${item.date} is confirmed.`);
  };

  const cancelAppointment = (appointmentId: string) => {
    setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, status: 'Cancelled' as const } : a));
    addToast('info', 'Appointment Cancelled', 'The scheduled visit has been marked as cancelled.');
  };

  const rescheduleAppointment = (appointmentId: string, newDate: string, newTime: string) => {
    setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, date: newDate, time: newTime, status: 'Upcoming' as const } : a));
    addToast('success', 'Visit Rescheduled', `Updated to ${newDate} at ${newTime}.`);
  };

  const addEnquiry = (item: Omit<Enquiry, 'id' | 'date'>) => {
    const newEnquiry: Enquiry = {
      ...item,
      id: 'enq-' + Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
    addToast('success', 'Enquiry Transmitted', 'Your enquiry has been dispatched to our senior advisory team.');
  };

  const updateLeadStatus = (leadId: string, status: CRMLead['status']) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status, lastContactDate: new Date().toISOString().split('T')[0] } : l));
    addToast('info', 'Lead Status Updated', `Lead status updated to ${status}.`);
  };

  const updateLeadNotes = (leadId: string, notes: string) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, notes, lastContactDate: new Date().toISOString().split('T')[0] } : l));
    addToast('success', 'Notes Saved', 'Lead CRM record updated successfully.');
  };

  const addLead = (leadItem: Omit<CRMLead, 'id' | 'lastContactDate'>) => {
    const newLead: CRMLead = {
      ...leadItem,
      id: 'lead-' + Date.now(),
      lastContactDate: new Date().toISOString().split('T')[0]
    };
    setLeads(prev => [newLead, ...prev]);
    addToast('success', 'Lead Created', `Added ${newLead.name} to CRM.`);
  };

  const sendReply = (messageId: string, text: string) => {
    setMessages(prev => prev.map(m => {
      if (m.id === messageId) {
        return {
          ...m,
          lastMessage: text,
          timestamp: 'Just now',
          thread: [
            ...m.thread,
            {
              id: 't-' + Date.now(),
              sender: 'Rhea Malhotra',
              text,
              time: 'Just now',
              isUser: true
            }
          ]
        };
      }
      return m;
    }));
    addToast('success', 'Message Sent', 'Your reply has been delivered.');
  };

  const markAsRead = (messageId: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, unread: false } : m));
  };

  const openScheduleModal = (property?: Property) => {
    setScheduleModalProperty(property || properties[0]);
  };

  const closeScheduleModal = () => {
    setScheduleModalProperty(null);
  };

  const openEnquiryModal = (property?: Property) => {
    setEnquiryModalProperty(property || properties[0]);
  };

  const closeEnquiryModal = () => {
    setEnquiryModalProperty(null);
  };

  return (
    <AppContext.Provider
      value={{
        properties,
        savedPropertyIds,
        toggleSaveProperty,
        isPropertySaved,
        appointments,
        addAppointment,
        cancelAppointment,
        rescheduleAppointment,
        enquiries,
        addEnquiry,
        leads,
        updateLeadStatus,
        updateLeadNotes,
        addLead,
        messages,
        sendReply,
        markAsRead,
        scheduleModalProperty,
        openScheduleModal,
        closeScheduleModal,
        enquiryModalProperty,
        openEnquiryModal,
        closeEnquiryModal,
        toasts,
        addToast,
        removeToast,
        agents,
        currentAgent
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
