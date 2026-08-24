import React from 'react';
import { useApp } from '../../context/AppContext';
import { dashboardMetricsData } from '../../data/analytics';
import {
  Users,
  Building,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

interface DashboardOverviewProps {
  onNavigate: (path: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const { properties, leads, appointments, currentAgent } = useApp();

  const activeLeads = leads.filter(l => l.status !== 'Closed / Acquired');
  const upcomingAppointments = appointments.filter(a => a.status === 'Upcoming');

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
            Management Console
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
            Welcome back, {currentAgent.name.split(' ')[0]}
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
            Live pipeline overview for Avenza Portfolio Advisory.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('/dashboard/leads')}
            className="px-5 py-2.5 bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#5A5A40] transition-colors"
          >
            + Add Client
          </button>
          <button
            onClick={() => onNavigate('/dashboard/properties')}
            className="px-5 py-2.5 bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#F5F2ED] transition-colors"
          >
            Inventory List
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60">
              Active Pipeline Leads
            </span>
            <Users className="w-4 h-4 text-[#5A5A40]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {activeLeads.length}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#5A5A40] font-medium mt-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18% from last month</span>
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#1A1A1A] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60">
              Scheduled Showings
            </span>
            <Calendar className="w-4 h-4 text-[#1A1A1A]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {upcomingAppointments.length}
          </div>
          <div className="text-[11px] text-[#1A1A1A]/60 mt-1">
            Next tour scheduled tomorrow
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60">
              Managed Inventory
            </span>
            <Building className="w-4 h-4 text-[#5A5A40]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {properties.length} Estates
          </div>
          <div className="text-[11px] text-[#1A1A1A]/60 mt-1">
            {dashboardMetricsData.totalPipelineValue} Portfolio Value
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#1A1A1A] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60">
              Advisory Conversion
            </span>
            <DollarSign className="w-4 h-4 text-[#1A1A1A]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {dashboardMetricsData.conversionRate}
          </div>
          <div className="text-[11px] text-[#5A5A40] font-medium mt-1">
            Top decile across prime agency benchmarks
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Leads Table + Upcoming Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Leads Table */}
        <div className="lg:col-span-8 bg-white border border-[#1A1A1A]/10 p-6 shadow-sm space-y-4 border-l-4 border-[#5A5A40]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
                Recent Client Inquiries & Leads
              </h3>
              <p className="text-xs text-[#1A1A1A]/60">Direct inquiries requiring advisor consultation</p>
            </div>
            <button
              onClick={() => onNavigate('/dashboard/leads')}
              className="text-xs font-semibold uppercase tracking-wider text-[#5A5A40] hover:text-[#1A1A1A] flex items-center gap-1"
            >
              <span>View All Leads</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#1A1A1A]/10 text-[#1A1A1A]/50 uppercase text-[9px] tracking-wider">
                  <th className="pb-3 font-bold">Client Name</th>
                  <th className="pb-3 font-bold">Interest / Property</th>
                  <th className="pb-3 font-bold">Budget</th>
                  <th className="pb-3 font-bold">Status</th>
                  <th className="pb-3 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/5">
                {leads.slice(0, 5).map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#F5F2ED] transition-colors">
                    <td className="py-3.5 font-medium text-[#1A1A1A]">
                      <div>{lead.name}</div>
                      <div className="text-[10px] text-[#1A1A1A]/50 font-normal">{lead.email}</div>
                    </td>
                    <td className="py-3.5 text-[#1A1A1A]/70 max-w-[200px] truncate">
                      {lead.propertyInterest}
                    </td>
                    <td className="py-3.5 font-semibold text-[#1A1A1A]">
                      {lead.budget}
                    </td>
                    <td className="py-3.5">
                      <span className="inline-flex px-2 py-0.5 text-[9px] font-bold uppercase bg-[#F5F2ED] text-[#5A5A40] border border-[#5A5A40]/30">
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        onClick={() => onNavigate('/dashboard/leads')}
                        className="text-xs font-semibold text-[#5A5A40] hover:underline"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Appointments Calendar Widget */}
        <div className="lg:col-span-4 bg-white border border-[#1A1A1A]/10 p-6 shadow-sm space-y-4 border-l-4 border-[#1A1A1A]">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
              Upcoming Showings
            </h3>
            <button
              onClick={() => onNavigate('/dashboard/appointments')}
              className="text-xs font-semibold uppercase tracking-wider text-[#5A5A40] hover:text-[#1A1A1A]"
            >
              All Tours
            </button>
          </div>

          <div className="space-y-3">
            {upcomingAppointments.slice(0, 4).map((apt) => (
              <div
                key={apt.id}
                className="p-3.5 bg-[#F5F2ED] border-l-2 border-[#5A5A40] space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-[#5A5A40] uppercase tracking-wider">
                    {apt.type}
                  </span>
                  <span className="text-[10px] text-[#1A1A1A]/50 font-medium">{apt.time}</span>
                </div>
                <h4 className="text-xs font-semibold text-[#1A1A1A]">{apt.propertyName}</h4>
                <div className="text-[11px] text-[#1A1A1A]/70 flex items-center justify-between pt-1">
                  <span>Client: {apt.userName}</span>
                  <span className="text-[#5A5A40] font-semibold">{apt.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
