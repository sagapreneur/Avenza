import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { MobileBottomNav } from './components/navigation/MobileBottomNav';
import { ScheduleVisitModal } from './components/common/ScheduleVisitModal';
import { EnquiryModal } from './components/common/EnquiryModal';
import { ToastContainer } from './components/common/Toast';

// Public Pages
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Collections } from './pages/Collections';
import { Agents } from './pages/Agents';
import { Journal } from './pages/Journal';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { SavedProperties } from './pages/SavedProperties';
import { Account } from './pages/Account';

// Dashboard Pages
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardOverview } from './pages/dashboard/DashboardOverview';
import { DashboardProperties } from './pages/dashboard/DashboardProperties';
import { DashboardLeads } from './pages/dashboard/DashboardLeads';
import { DashboardAppointments } from './pages/dashboard/DashboardAppointments';
import { DashboardAnalytics } from './pages/dashboard/DashboardAnalytics';
import { DashboardMessages } from './pages/dashboard/DashboardMessages';
import { DashboardSettings } from './pages/dashboard/DashboardSettings';

export function AppContent() {
  // Navigation State supporting hash or path routing
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || window.location.pathname || '/';
  });

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setCurrentPath(hash || '/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Determine current page render
  const renderContent = () => {
    // 1. Dashboard Sub-Routes
    if (currentPath.startsWith('/dashboard')) {
      let dashboardPage = <DashboardOverview onNavigate={navigate} />;

      if (currentPath === '/dashboard/properties') {
        dashboardPage = <DashboardProperties onNavigate={navigate} />;
      } else if (currentPath === '/dashboard/leads') {
        dashboardPage = <DashboardLeads onNavigate={navigate} />;
      } else if (currentPath === '/dashboard/appointments') {
        dashboardPage = <DashboardAppointments onNavigate={navigate} />;
      } else if (currentPath === '/dashboard/analytics') {
        dashboardPage = <DashboardAnalytics onNavigate={navigate} />;
      } else if (currentPath === '/dashboard/messages') {
        dashboardPage = <DashboardMessages onNavigate={navigate} />;
      } else if (currentPath === '/dashboard/settings') {
        dashboardPage = <DashboardSettings onNavigate={navigate} />;
      }

      return (
        <DashboardLayout currentPath={currentPath} onNavigate={navigate}>
          {dashboardPage}
        </DashboardLayout>
      );
    }

    // 2. Public Sub-Routes
    let pageComponent = <Home onNavigate={navigate} />;

    if (currentPath.startsWith('/properties/')) {
      const propertyId = currentPath.replace('/properties/', '').split('?')[0];
      pageComponent = <PropertyDetail propertyId={propertyId} onNavigate={navigate} />;
    } else if (currentPath.startsWith('/properties')) {
      pageComponent = <Properties onNavigate={navigate} />;
    } else if (currentPath.startsWith('/collections')) {
      pageComponent = <Collections onNavigate={navigate} />;
    } else if (currentPath.startsWith('/agents')) {
      pageComponent = <Agents onNavigate={navigate} />;
    } else if (currentPath.startsWith('/journal')) {
      pageComponent = <Journal onNavigate={navigate} />;
    } else if (currentPath === '/about') {
      pageComponent = <About onNavigate={navigate} />;
    } else if (currentPath === '/contact') {
      pageComponent = <Contact onNavigate={navigate} />;
    } else if (currentPath === '/saved') {
      pageComponent = <SavedProperties onNavigate={navigate} />;
    } else if (currentPath.startsWith('/account')) {
      const isVisits = currentPath.includes('/visits');
      const isEnquiries = currentPath.includes('/enquiries');
      const tab = isVisits ? 'visits' : isEnquiries ? 'enquiries' : 'overview';
      pageComponent = <Account initialTab={tab} onNavigate={navigate} />;
    }

    return (
      <div className="min-h-screen flex flex-col bg-[#F5F2ED] text-[#1A1A1A]">
        <Navbar currentPath={currentPath} onNavigate={navigate} />
        <main className="flex-grow">{pageComponent}</main>
        <Footer onNavigate={navigate} />
        <MobileBottomNav currentPath={currentPath} onNavigate={navigate} />
      </div>
    );
  };

  return (
    <>
      {renderContent()}
      <ScheduleVisitModal />
      <EnquiryModal />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
