import { useState, useEffect } from 'react'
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
  Loader2,
  Check,
} from 'lucide-react'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../lib/api'
import type { UserProfile, UserSettings } from '../types'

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
  { name: 'Cartel AI Free', type: 'Default (Qwen 3 4B)', active: true, badge: '✓ Active' },
  { name: 'Llama 3.1 70B', type: 'Local (Ollama)', active: false },
  { name: 'Qwen 2.5 72B', type: 'Local (Ollama)', active: false },
  { name: 'Mistral Large', type: 'Cloud API', active: false },
  { name: 'GPT-4o', type: 'OpenAI API', active: false },
  { name: 'Claude 3.5 Sonnet', type: 'Anthropic API', active: false },
]

export default function SettingsPage() {
  const { user } = useAuth()
  const [activeSection, setActiveSection] = useState('profile')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [displayName, setDisplayName] = useState('')
  const [organization, setOrganization] = useState('')
  const [theme, setTheme] = useState('dark')
  const [notifications, setNotifications] = useState(true)
  const [localLLM, setLocalLLM] = useState(true)
  const [privacyMode, setPrivacyMode] = useState(true)
  const [apiKey, setApiKey] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    api.settings.getProfile().then(({ profile: p }) => {
      setProfile(p)
      setDisplayName(p.display_name ?? '')
      setOrganization(p.organization ?? '')
    }).catch(() => {})

    api.settings.get().then(({ settings: s }) => {
      setSettings(s)
      setTheme(s.theme)
      setNotifications(s.notifications_enabled)
      setLocalLLM(s.local_llm_priority)
      setPrivacyMode(s.privacy_shield)
    }).catch(() => {})
  }, [])

  const showSaved = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const saveProfile = async () => {
    setSaving(true)
    try {
      const { profile: p } = await api.settings.updateProfile({ displayName, organization })
      setProfile(p)
      showSaved()
    } catch {
      // silent
    } finally {
      setSaving(false)
    }
  }

  const saveSettings = async (updates: Parameters<typeof api.settings.update>[0]) => {
    setSaving(true)
    try {
      const { settings: s } = await api.settings.update(updates)
      setSettings(s)
      showSaved()
    } catch {
      // silent
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen p-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="section-title">Settings</h1>
          <p className="section-subtitle">Configure your intelligence network</p>
        </div>
        {saved && (
          <span className="flex items-center gap-1 text-xs text-emerald-400">
            <Check className="w-3.5 h-3.5" /> Saved
          </span>
        )}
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
                  <div className="font-semibold text-lg">{displayName || 'Cartel Operator'}</div>
                  <div className="text-sm text-cartel-silver">{profile?.email ?? user?.email}</div>
                  <div className="text-xs text-emerald-400 mt-1">Enterprise Plan</div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-cartel-silver mb-1.5 block">Display Name</label>
                  <input
                    className="input-field"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs text-cartel-silver mb-1.5 block">Organization</label>
                  <input
                    className="input-field"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>
                <button onClick={saveProfile} disabled={saving} className="btn-primary text-sm flex items-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Profile'}
                </button>
              </div>
            </GlassPanel>
          )}

          {activeSection === 'models' && (
            <GlassPanel className="p-6" delay={0.1}>
              <h3 className="font-semibold mb-2">AI Models</h3>
              <p className="text-xs text-cartel-silver mb-6">
                Cartel AI Free is your default model. Add alternative providers below for flexibility.
              </p>
              <div className="space-y-2">
                {models.map((model) => (
                  <div
                    key={model.name}
                    className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                      model.active
                        ? 'bg-emerald-500/10 border border-emerald-500/30'
                        : 'bg-white/[0.02] border border-white/[0.04] hover:border-white/10'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium">{model.name}</div>
                      <div className="text-[10px] text-cartel-silver mt-0.5">{model.type}</div>
                    </div>
                    {model.active ? (
                      <div className="flex items-center gap-1.5">
                        <span className="status-dot active" />
                        <span className="text-[10px] text-emerald-400 font-medium">Active</span>
                      </div>
                    ) : (
                      <button
                        className="text-[10px] px-2 py-1 rounded border border-white/10 hover:border-white/20 transition-colors"
                      >
                        Add
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <div className="text-xs font-medium text-blue-300">About Cartel AI Free</div>
                </div>
                <p className="text-xs text-blue-200/70">
                  Powered by Qwen 3 4B Instruct - a lightweight, powerful open-source model optimized for fast responses on consumer hardware. Perfect for most tasks with minimal resource usage.
                </p>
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
                    set: (v: boolean) => {
                      setLocalLLM(v)
                      saveSettings({ localLlmPriority: v })
                    },
                  },
                  {
                    label: 'Privacy Shield',
                    desc: 'End-to-end encryption for all conversations',
                    value: privacyMode,
                    set: (v: boolean) => {
                      setPrivacyMode(v)
                      saveSettings({ privacyShield: v })
                    },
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

          {activeSection === 'appearance' && (
            <GlassPanel className="p-6" delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <Moon className="w-5 h-5 text-white/50" />
                <h3 className="font-semibold">Appearance</h3>
              </div>
              <p className="text-xs text-cartel-silver mb-6">Customize your workspace theme</p>
              <div className="space-y-3">
                {['dark', 'oled', 'system'].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTheme(t)
                      saveSettings({ theme: t })
                    }}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                      theme === t
                        ? 'bg-white/10 border border-white/15'
                        : 'bg-white/[0.02] border border-white/[0.04] hover:border-white/10'
                    }`}
                  >
                    <span className="text-sm font-medium capitalize">{t === 'oled' ? 'OLED Black' : t}</span>
                    {theme === t && <Check className="w-4 h-4 text-emerald-400" />}
                  </button>
                ))}
              </div>
            </GlassPanel>
          )}

          {activeSection === 'notifications' && (
            <GlassPanel className="p-6" delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-5 h-5 text-white/50" />
                <h3 className="font-semibold">Notifications</h3>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02]">
                <div>
                  <div className="text-sm font-medium">Push Notifications</div>
                  <div className="text-xs text-cartel-silver mt-0.5">Agent status and research completion alerts</div>
                </div>
                <button
                  onClick={() => {
                    const next = !notifications
                    setNotifications(next)
                    saveSettings({ notificationsEnabled: next })
                  }}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    notifications ? 'bg-emerald-500/30' : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                      notifications ? 'left-5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            </GlassPanel>
          )}

          {activeSection === 'api' && (
            <GlassPanel className="p-6" delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <Key className="w-5 h-5 text-white/50" />
                <h3 className="font-semibold">API Keys</h3>
              </div>
              <p className="text-xs text-cartel-silver mb-6">
                Configure your personal OpenAI API key for enhanced AI responses
              </p>
              {settings?.openai_api_key && (
                <p className="text-xs text-cartel-silver mb-2">
                  Current key: {settings.openai_api_key}
                </p>
              )}
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-cartel-silver mb-1.5 block">OpenAI API Key</label>
                  <input
                    type="password"
                    className="input-field"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                  />
                </div>
                <button
                  onClick={() => saveSettings({ openaiApiKey: apiKey })}
                  disabled={saving || !apiKey}
                  className="btn-primary text-sm flex items-center gap-2"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save API Key'}
                </button>
              </div>
            </GlassPanel>
          )}

          {(activeSection === 'voice' || activeSection === 'integrations') && (
            <GlassPanel className="p-6" delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                {activeSection === 'voice' && <Mic className="w-5 h-5 text-white/50" />}
                {activeSection === 'integrations' && <Monitor className="w-5 h-5 text-white/50" />}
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
