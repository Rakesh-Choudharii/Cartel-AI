import { useState } from 'react'
import {
  Bell,
  Cpu,
  Globe,
  Key,
  Mic,
  Monitor,
  Moon,
  Shield,
  User,
} from 'lucide-react'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'

const settingsSections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'models', label: 'AI Models', icon: Cpu },
  { id: 'privacy', label: 'Privacy & Security', icon: Shield },
  { id: 'voice', label: 'Voice', icon: Mic },
  { id: 'integrations', label: 'Integrations', icon: Globe },
  { id: 'appearance', label: 'Appearance', icon: Moon },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
]

const models = [
  { name: 'Cartel Intelligence v3', type: 'Cloud', active: true },
  { name: 'Llama 3.1 70B', type: 'Local (Ollama)', active: true },
  { name: 'Qwen 2.5 72B', type: 'Local (Ollama)', active: false },
  { name: 'Mistral Large', type: 'Cloud', active: false },
  { name: 'GPT-4o', type: 'Cloud', active: true },
  { name: 'Claude 3.5 Sonnet', type: 'Cloud', active: true },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')
  const [localLLM, setLocalLLM] = useState(true)
  const [privacyMode, setPrivacyMode] = useState(true)

  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="section-title">Settings</h1>
        <p className="section-subtitle">Configure your intelligence network</p>
      </header>

      <div className="max-w-6xl mx-auto flex gap-4">
        <GlassPanel className="w-56 p-3 flex-shrink-0 hidden md:block" delay={0}>
          <nav className="space-y-1">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full nav-item ${activeSection === section.id ? 'active' : ''}`}
              >
                <section.icon className="w-4 h-4" />
                {section.label}
              </button>
            ))}
          </nav>
        </GlassPanel>

        <div className="flex-1 space-y-4">
          {activeSection === 'profile' && (
            <GlassPanel className="p-6" delay={0.1}>
              <h3 className="font-semibold mb-6">Profile</h3>
              <div className="flex items-center gap-4 mb-6">
                <Logo size="lg" showGlow />
                <div>
                  <div className="font-semibold text-lg">Cartel Operator</div>
                  <div className="text-sm text-cartel-silver">operator@cartel.ai</div>
                  <div className="text-xs text-emerald-400 mt-1">Enterprise Plan</div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-cartel-silver mb-1.5 block">Display Name</label>
                  <input className="input-field" defaultValue="Cartel Operator" />
                </div>
                <div>
                  <label className="text-xs text-cartel-silver mb-1.5 block">Organization</label>
                  <input className="input-field" defaultValue="Cartel Intelligence Corp." />
                </div>
              </div>
            </GlassPanel>
          )}

          {activeSection === 'models' && (
            <GlassPanel className="p-6" delay={0.1}>
              <h3 className="font-semibold mb-2">AI Models</h3>
              <p className="text-xs text-cartel-silver mb-6">
                Configure cloud and local LLM providers
              </p>
              <div className="space-y-2">
                {models.map((model) => (
                  <div
                    key={model.name}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                  >
                    <div>
                      <div className="text-sm font-medium">{model.name}</div>
                      <div className="text-[10px] text-cartel-silver mt-0.5">{model.type}</div>
                    </div>
                    <button
                      className={`w-10 h-5 rounded-full transition-colors relative ${
                        model.active ? 'bg-emerald-500/30' : 'bg-white/10'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                          model.active ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Ollama Local Server</div>
                    <div className="text-[10px] text-cartel-silver">localhost:11434</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="status-dot active" />
                    <span className="text-[10px] text-emerald-400">Connected</span>
                  </div>
                </div>
              </div>
            </GlassPanel>
          )}

          {activeSection === 'privacy' && (
            <GlassPanel className="p-6" delay={0.1}>
              <h3 className="font-semibold mb-6">Privacy & Security</h3>
              <div className="space-y-4">
                {[
                  {
                    label: 'Local LLM Priority',
                    desc: 'Route sensitive queries to local models first',
                    value: localLLM,
                    set: setLocalLLM,
                  },
                  {
                    label: 'Privacy Shield',
                    desc: 'End-to-end encryption for all conversations',
                    value: privacyMode,
                    set: setPrivacyMode,
                  },
                ].map((setting) => (
                  <div
                    key={setting.label}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02]"
                  >
                    <div>
                      <div className="text-sm font-medium">{setting.label}</div>
                      <div className="text-xs text-cartel-silver mt-0.5">{setting.desc}</div>
                    </div>
                    <button
                      onClick={() => setting.set(!setting.value)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${
                        setting.value ? 'bg-emerald-500/30' : 'bg-white/10'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                          setting.value ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </GlassPanel>
          )}

          {(activeSection === 'voice' || activeSection === 'integrations' || activeSection === 'appearance' || activeSection === 'notifications' || activeSection === 'api') && (
            <GlassPanel className="p-6" delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                {activeSection === 'voice' && <Mic className="w-5 h-5 text-white/50" />}
                {activeSection === 'integrations' && <Monitor className="w-5 h-5 text-white/50" />}
                {activeSection === 'appearance' && <Moon className="w-5 h-5 text-white/50" />}
                {activeSection === 'notifications' && <Bell className="w-5 h-5 text-white/50" />}
                {activeSection === 'api' && <Key className="w-5 h-5 text-white/50" />}
                <h3 className="font-semibold capitalize">{activeSection}</h3>
              </div>
              <p className="text-sm text-cartel-silver">
                Configuration options for {activeSection} will appear here. All integrations support
                autonomous agent orchestration through the Cartel AI network.
              </p>
            </GlassPanel>
          )}
        </div>
      </div>
    </div>
  )
}
