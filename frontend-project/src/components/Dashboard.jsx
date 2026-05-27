import React, { useEffect, useState } from 'react'
import { Building2, Truck, Package } from 'lucide-react'
import api from '../api/axios'

export default function Dashboard() {
  const [stats, setStats] = useState({ suppliers: 0, shipments: 0, deliveries: 0 })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [supRes, shipRes, delRes] = await Promise.all([
          api.get('/suppliers'),
          api.get('/shipments'),
          api.get('/deliveries'),
        ])
        setStats({
          suppliers: supRes.data.length,
          shipments: shipRes.data.length,
          deliveries: delRes.data.length,
        })
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
    fetchStats()
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <Building2 size={36} className="text-blue-500 mb-2" />
          <h3 className="text-gray-500 text-sm font-medium">Total Suppliers</h3>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.suppliers}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
          <Truck size={36} className="text-orange-500 mb-2" />
          <h3 className="text-gray-500 text-sm font-medium">Total Shipments</h3>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.shipments}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <Package size={36} className="text-green-500 mb-2" />
          <h3 className="text-gray-500 text-sm font-medium">Total Deliveries</h3>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.deliveries}</p>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Welcome to Supply Chain Management System</h2>
        <p className="text-gray-600">
          Manage your suppliers, shipments, and deliveries efficiently. Use the sidebar to navigate
          through different modules and generate reports.
        </p>
      </div>
    </div>
  )
}
