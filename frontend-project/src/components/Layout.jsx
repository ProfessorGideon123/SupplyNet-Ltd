import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Building2, Truck, Package, BarChart3 } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/supplier', label: 'Supplier', icon: Building2 },
  { to: '/shipment', label: 'Shipment', icon: Truck },
  { to: '/delivery', label: 'Delivery', icon: Package },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

export default function Layout() {
  const navigate = useNavigate()
  const username = localStorage.getItem('username')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col">
        <div className="p-5 border-b border-blue-700">
          <h2 className="text-xl font-bold">SupplyNet Ltd</h2>
          <p className="text-sm text-blue-200 mt-1">SCMS Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-100 hover:bg-blue-700'
                }`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-blue-700">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-200">{username}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-blue-200 hover:text-white transition"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
