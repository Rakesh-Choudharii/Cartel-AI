import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardLayout from './layouts/DashboardLayout'
import HomePage from './pages/HomePage'
import ChatPage from './pages/ChatPage'
import ResearchPage from './pages/ResearchPage'
import AgentsPage from './pages/AgentsPage'
import MemoryPage from './pages/MemoryPage'
import DocumentsPage from './pages/DocumentsPage'
import AutomationsPage from './pages/AutomationsPage'
import SettingsPage from './pages/SettingsPage'
import ShowcasePage from './pages/ShowcasePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/showcase" element={<ShowcasePage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<HomePage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="research" element={<ResearchPage />} />
        <Route path="agents" element={<AgentsPage />} />
        <Route path="memory" element={<MemoryPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="automations" element={<AutomationsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
