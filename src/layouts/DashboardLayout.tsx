import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import Sidebar from '../components/Sidebar'
import GlobeBackground from '../components/GlobeBackground'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-cartel-black relative">
      <GlobeBackground intensity={0.6} />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <motion.main
        className="relative z-10 min-h-screen transition-all duration-300"
        animate={{ marginLeft: collapsed ? 72 : 260 }}
      >
        <Outlet />
      </motion.main>
    </div>
  )
}
