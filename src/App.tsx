import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Landing Page
import { LandingPage } from './pages/LandingPage';

// Layout & Dashboard Pages
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { People } from './pages/People';
import { CreatePerson } from './pages/CreatePerson';
import { PersonProfile } from './pages/PersonProfile';
import { Chat } from './pages/Chat';
import { VoiceExperiencePage } from './pages/VoiceExperiencePage';
import { MemoriesPage } from './pages/MemoriesPage';
import { MemoryDetailPage } from './pages/MemoryDetailPage';
import { TimelinePage } from './pages/TimelinePage';
import { StoriesPage } from './pages/StoriesPage';
import { FamilyPage } from './pages/FamilyPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Authenticated Dashboard Application */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/people" element={<People />} />
            <Route path="/people/create" element={<CreatePerson />} />
            <Route path="/people/:id" element={<PersonProfile />} />
            <Route path="/people/:id/chat" element={<Chat />} />
            <Route path="/conversations" element={<Chat />} />
            <Route path="/people/:id/voice" element={<VoiceExperiencePage />} />
            <Route path="/memories" element={<MemoriesPage />} />
            <Route path="/memories/:id" element={<MemoryDetailPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/family" element={<FamilyPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/settings/:tab" element={<SettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
