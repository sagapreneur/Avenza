import React from 'react';
import { useApp } from '../../context/AppContext';
import { dashboardMetricsData, monthlyPerformanceData, cityDistributionData, propertyTypeBreakdown } from '../../data/analytics';
import { TrendingUp, BarChart3, PieChart, Users, DollarSign, Calendar, Compass, ArrowUpRight } from 'lucide-react';

interface DashboardAnalyticsProps {
  onNavigate: (path: string) => void;
}

export const DashboardAnalytics: React.FC<DashboardAnalyticsProps> = ({ onNavigate }) => {
  const { properties, leads } = useApp();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
          Executive Intelligence
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
          Portfolio Advisory & Market Analytics
        </h1>
        <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
          Real-time performance benchmarks, high-net-worth transaction pacing, and territorial inventory valuation.
        </p>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm">
          <div className="flex items-center justify-between text-[#1A1A1A]/50">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Pipeline Value</span>
            <DollarSign className="w-4 h-4 text-[#5A5A40]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {dashboardMetricsData.totalPipelineValue}
          </div>
          <div className="text-[11px] text-[#5A5A40] font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+22% YoY capital deployment</span>
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#1A1A1A] shadow-sm">
          <div className="flex items-center justify-between text-[#1A1A1A]/50">
            <span className="text-[10px] font-bold uppercase tracking-wider">Advisory Conversion</span>
            <TrendingUp className="w-4 h-4 text-[#1A1A1A]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {dashboardMetricsData.conversionRate}
          </div>
          <div className="text-[11px] text-[#1A1A1A]/60 mt-1">
            Top decile across luxury real estate brokerages
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm">
          <div className="flex items-center justify-between text-[#1A1A1A]/50">
            <span className="text-[10px] font-bold uppercase tracking-wider">Avg Days on Market</span>
            <Calendar className="w-4 h-4 text-[#5A5A40]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {dashboardMetricsData.averageDaysOnMarket} Days
          </div>
          <div className="text-[11px] text-[#5A5A40] font-medium mt-1">
            45% faster velocity than prime city averages
          </div>
        </div>

        <div className="bg-white p-6 border-l-4 border-[#1A1A1A] shadow-sm">
          <div className="flex items-center justify-between text-[#1A1A1A]/50">
            <span className="text-[10px] font-bold uppercase tracking-wider">Client Satisfaction</span>
            <Users className="w-4 h-4 text-[#1A1A1A]" />
          </div>
          <div className="font-serif text-3xl text-[#1A1A1A] font-light mt-2" style={{ fontFamily: 'Georgia, serif' }}>
            {dashboardMetricsData.clientSatisfactionScore}
          </div>
          <div className="text-[11px] text-[#1A1A1A]/60 mt-1">
            Based on post-closure verified surveys
          </div>
        </div>
      </div>

      {/* Monthly Performance Visual Chart Bars */}
      <div className="bg-white p-6 sm:p-8 border-l-4 border-[#5A5A40] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
              6-Month Advisory Velocity & Showing Volume
            </h2>
            <p className="text-xs text-[#1A1A1A]/60">Monthly growth in prospective showings, direct enquiries, and closures</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#1A1A1A]" /> Showings</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#5A5A40]" /> Closures</span>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="grid grid-cols-6 gap-3 sm:gap-6 pt-6 border-b border-[#1A1A1A]/10 pb-6">
          {monthlyPerformanceData.map((d) => (
            <div key={d.month} className="flex flex-col items-center gap-2">
              <div className="w-full h-44 bg-[#F5F2ED] flex items-end justify-center p-2 gap-1.5 sm:gap-3 relative group">
                <div
                  style={{ height: `${(d.visits / 90) * 100}%` }}
                  className="w-1/2 bg-[#1A1A1A] transition-all group-hover:opacity-80"
                  title={`${d.visits} Visits`}
                />
                <div
                  style={{ height: `${(d.closures / 12) * 100}%` }}
                  className="w-1/2 bg-[#5A5A40] transition-all group-hover:opacity-80"
                  title={`${d.closures} Closures`}
                />
              </div>
              <span className="text-xs font-semibold text-[#1A1A1A]">{d.month}</span>
              <span className="text-[10px] text-[#1A1A1A]/50">{d.enquiries} Enquiries</span>
            </div>
          ))}
        </div>
      </div>

      {/* Territorial & Typology Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* City Breakdown */}
        <div className="bg-white p-6 border-l-4 border-[#5A5A40] shadow-sm space-y-4">
          <h3 className="font-serif text-lg text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
            Territorial Capital Concentration
          </h3>
          <div className="space-y-3">
            {cityDistributionData.map(item => (
              <div key={item.city} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#1A1A1A]">{item.city} ({item.count} Estates)</span>
                  <span className="text-[#5A5A40] font-semibold">{item.value}</span>
                </div>
                <div className="w-full h-2 bg-[#F5F2ED] overflow-hidden">
                  <div
                    style={{ width: `${item.percentage * 2}%` }}
                    className="h-full bg-[#1A1A1A]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typology Breakdown */}
        <div className="bg-white p-6 border-l-4 border-[#1A1A1A] shadow-sm space-y-4">
          <h3 className="font-serif text-lg text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
            Architectural Typology Distribution
          </h3>
          <div className="space-y-3">
            {propertyTypeBreakdown.map(t => (
              <div key={t.type} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#1A1A1A]">{t.type}</span>
                  <span className="text-[#1A1A1A]/70">{t.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-[#F5F2ED] overflow-hidden">
                  <div
                    style={{ width: `${t.percentage}%`, backgroundColor: t.color === '#9C7E5A' ? '#5A5A40' : t.color }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
