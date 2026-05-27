import React, { useState } from 'react'
import { Building2, Truck, Package } from 'lucide-react'
import api from '../api/axios'

export default function Reports() {
  const [report, setReport] = useState(null)
  const [period, setPeriod] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchReport = async (type) => {
    setLoading(true)
    setPeriod(type)
    try {
      const res = await api.get(`/reports/${type}`)
      setReport(res.data)
    } catch (err) {
      console.error('Error fetching report:', err)
      setReport(null)
    } finally {
      setLoading(false)
    }
  }

  const downloadCSV = () => {
    if (!report) return
    let csv = 'Type,Count,Details\n'
    const addSection = (label, items) => {
      items.forEach((item) => {
        csv += `${label},,${JSON.stringify(item)}\n`
      })
    }
    addSection('Supplier', report.suppliers.data)
    addSection('Shipment', report.shipments.data)
    addSection('Delivery', report.deliveries.data)
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${period}_report_${report.date || report.from}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Reports</h1>
      <div className="flex gap-4 mb-6 flex-wrap">
        <button onClick={() => fetchReport('daily')} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition">Daily Report</button>
        <button onClick={() => fetchReport('weekly')} className="bg-purple-600 text-white px-6 py-2.5 rounded-lg hover:bg-purple-700 transition">Weekly Report</button>
        <button onClick={() => fetchReport('monthly')} className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition">Monthly Report</button>
      </div>

      {loading && <p className="text-gray-500">Loading report...</p>}

      {report && !loading && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold capitalize">{period} Report</h2>
            <button onClick={downloadCSV} className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition text-sm">Download CSV</button>
          </div>
          <p className="text-sm text-gray-500">
            {report.date ? `Date: ${report.date}` : `Period: ${report.from} to ${report.to}`}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ReportCard title="Suppliers" count={report.suppliers.count} icon={Building2} data={report.suppliers.data} fields={['supplierCode', 'supplierName', 'email']} />
            <ReportCard title="Shipments" count={report.shipments.count} icon={Truck} data={report.shipments.data} fields={['shipmentNumber', 'destination', 'shipmentStatus']} />
            <ReportCard title="Deliveries" count={report.deliveries.count} icon={Package} data={report.deliveries.data} fields={['deliveryCode', 'quantityDelivered', 'deliveryStatus']} />
          </div>
        </div>
      )}
    </div>
  )
}

function ReportCard({ title, count, icon, data, fields }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        {React.createElement(icon, { size: 32, className: 'text-blue-500' })}
        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <p className="text-2xl font-bold text-blue-600">{count}</p>
        </div>
      </div>
      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data for this period</p>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {data.slice(0, 10).map((item, i) => (
            <div key={i} className="text-xs bg-gray-50 rounded p-2">
              {fields.map((f) => (
                <p key={f} className="text-gray-600"><span className="font-medium capitalize">{f.replace(/([A-Z])/g, ' $1')}:</span> {item[f]?.toString() || ''}</p>
              ))}
            </div>
          ))}
          {data.length > 10 && <p className="text-xs text-gray-400">...and {data.length - 10} more</p>}
        </div>
      )}
    </div>
  )
}
