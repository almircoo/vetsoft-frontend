import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  LayoutDashboard,
  Users,
  PawPrint,
  Stethoscope,
  Activity,
  Calendar,
  User,
  Menu,
  ChevronDown,
} from 'lucide-react'

export const Navbar = () => {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'VETERINARIO', 'USUARIO'] },
    { path: '/clientes', label: 'Clientes', icon: Users, roles: ['ADMIN', 'VETERINARIO'] },
    { path: '/pacientes', label: 'Pacientes', icon: PawPrint, roles: ['ADMIN', 'VETERINARIO', 'USUARIO'] },
    { path: '/veterinarios', label: 'Veterinarios', icon: Stethoscope, roles: ['ADMIN'] },
    { path: '/servicios', label: 'Servicios', icon: Activity, roles: ['ADMIN', 'VETERINARIO'] },
    { path: '/citas', label: 'Citas', icon: Calendar, roles: ['ADMIN', 'VETERINARIO', 'USUARIO'] },
    { path: '/usuarios', label: 'Usuarios', icon: User, roles: ['ADMIN'] },
  ]

  const allowedItems = menuItems.filter(item => item.roles.includes(user?.rol))

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-orange-100 shadow-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 rounded-lg bg-orange-primary flex items-center justify-center">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-dark-600 hidden sm:inline">VetSoft</span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {allowedItems.map((item) => {
              const IconComponent = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all
                    ${isActive
                      ? 'bg-orange-primary text-white'
                      : 'text-dark-600 hover:bg-orange-50 hover:text-orange-primary'
                    }
                  `}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </NavLink>
              )
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-dark-600 hover:bg-orange-50"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-orange-50 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-orange-primary text-white flex items-center justify-center font-bold text-sm">
                  {user?.nombre?.charAt(0).toUpperCase() || 'U'}
                </div>
                <ChevronDown className={`w-4 h-4 text-dark-600 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-orange-100 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-orange-100">
                    <p className="font-semibold text-dark-600">{user?.nombre}</p>
                    <p className="text-xs text-muted">{user?.rol}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 text-dark-600 font-medium transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-orange-100 space-y-2">
            {allowedItems.map((item) => {
              const IconComponent = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all block
                    ${isActive
                      ? 'bg-orange-primary text-white'
                      : 'text-dark-600 hover:bg-orange-50'
                    }
                  `}
                >
                  <IconComponent className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        )}
      </div>
    </nav>
  )
}
