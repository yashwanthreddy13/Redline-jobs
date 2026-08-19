import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { SavedJobsProvider } from './context/SavedJobsContext';

// Layout
import { DashboardLayout } from './components/layout/DashboardLayout';

// Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { JobSearch } from './pages/JobSearch';
import { JobDetails } from './pages/JobDetails';
import { SavedJobs } from './pages/SavedJobs';
import { Applications } from './pages/Applications';
import { SourceMonitor } from './pages/SourceMonitor';
import { Pipeline } from './pages/Pipeline';
import { Analytics } from './pages/Analytics';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <SavedJobsProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Pages */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Main App Routes with DashboardLayout */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/jobs" element={<JobSearch />} />
                <Route path="/jobs/:id" element={<JobDetails />} />
                <Route path="/saved" element={<SavedJobs />} />
                <Route path="/applications" element={<Applications />} />
                <Route path="/sources" element={<SourceMonitor />} />
                <Route path="/pipeline" element={<Pipeline />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />

                {/* Legacy /app alias routes */}
                <Route path="/app" element={<Navigate to="/dashboard" replace />} />
                <Route path="/app/jobs" element={<Navigate to="/jobs" replace />} />
                <Route path="/app/saved" element={<Navigate to="/saved" replace />} />
                <Route path="/app/applications" element={<Navigate to="/applications" replace />} />
                <Route path="/app/sources" element={<Navigate to="/sources" replace />} />
                <Route path="/app/pipeline" element={<Navigate to="/pipeline" replace />} />
                <Route path="/app/analytics" element={<Navigate to="/analytics" replace />} />
                <Route path="/app/profile" element={<Navigate to="/profile" replace />} />
                <Route path="/app/settings" element={<Navigate to="/settings" replace />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </SavedJobsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
