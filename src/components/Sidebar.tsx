import { NavLink, useNavigate } from 'react-router-dom'
import {
  MessageSquare,
  Search,
  Bot,
  Brain,
  FileText,
  Zap,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LogOut,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Logo, { LogoAvatar } from './Logo'
import { useAuth } from '../contexts/AuthContext'

const navItems = [
  { to: '/app', icon: Sparkles, label: 'Home', end: true },
  { to: '/app/chat', icon: MessageSquare, label: 'Chat' },
  { to: '/app/research', icon: Search, label: 'Research' },
  { to: '/app/agents', icon: Bot, label: 'Agents' },
  { to: '/app/memory', icon: Brain, label: 'Memory' },
  { to: '/app/documents', icon: FileText, label: 'Documents' },
  { to: '/app/automations', icon: Zap, label: 'Automations' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  const displayName = user?.user_metadata?.display_name ?? user?.email?.split('@')[0] ?? 'Operator'

  return (
    <motion.aside
      className="fixed left-0 top-0 h-screen z-40 flex flex-col border-r border-white/[0.06] bg-black/60 backdrop-blur-2xl"
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/[0.06]">
        {!collapsed && <Logo size="sm" showGlow />}
        {collapsed && <Logo size="sm" showGlow />}
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <div className="font-bold text-sm tracking-widest text-white">CARTEL AI</div>
            <div className="text-[10px] text-cartel-silver tracking-wide">Intelligence Network</div>
          </motion.div>
        )}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
            }
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/[0.06] space-y-2">
        <div className={`glass-panel p-3 ${collapsed ? 'flex justify-center' : ''}`}>
          <div className="flex items-center gap-3">
            <LogoAvatar size={collapsed ? 28 : 36} />
            {!collapsed && (
              <div className="overflow-hidden flex-1">
                <div className="text-xs font-medium text-white truncate">{displayName}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="status-dot active" />
                  <span className="text-[10px] text-emerald-400">Online</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className={`w-full nav-item text-cartel-silver hover:text-red-400 ${collapsed ? 'justify-center px-2' : ''}`}
          title="Sign out"
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white/10 border border-white/10
          flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </motion.aside>
  )
}
