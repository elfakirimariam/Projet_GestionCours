import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Courses from './components/Courses';
import Students from './components/Students';
import CalendarComponent from './components/CalendarComponent';
import Analytics from './components/Analytics';
import Messages from './components/Messages';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Site from './components/Site';
import Signaln from './components/SignIn';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>
      <Routes>
        <Route path="/site" element={<Site />} />
         <Route path="/signIn" element={<Signaln />} /> 

         
        <Route path="*" element={
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
            <Sidebar 
              isOpen={sidebarOpen}
              toggleSidebar={toggleSidebar}
            />
            
            <div className="lg:ml-64">
              <Header toggleSidebar={toggleSidebar} />
              <main className="p-6">
                <Routes>
                  <Route path="/" element={<Navigate to="/site" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/students" element={<Students />} />
                  <Route path="/calendar" element={<CalendarComponent />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/settings" element={<Settings />} />
                  
                </Routes>
              </main>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}