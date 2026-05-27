import React, { useState, useEffect } from 'react'
import api from '../api/axios'

const statuses = ['Pending', 'In Transit', 'Delivered', 'Cancelled']

export default function Shipment() {
  const [form, setForm] = useState({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'Pending', destination: '', supplierCode: '' })
  const [shipments, setShipments] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchShipments(); fetchSuppliers() }, [])

  const fetchShipments = async () => {
    try {
      const res = await api.get('/shipments')
      setShipments(res.data)
    } catch (err) { console.error(err) }
  }

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers')
      setSuppliers(res.data)
    } catch (err) { console.error(err) }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      if (editing) {
        await api.put(`/shipments/${editing}`, form)
        setMessage('Shipment updated successfully')
      } else {
        await api.post('/shipments', form)
        setMessage('Shipment added successfully')
      }
      setForm({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'Pending', destination: '', supplierCode: '' })
      setEditing(null)
      fetchShipments()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving shipment')
    }
  }

  const handleEdit = (s) => {
    setForm({
      shipmentNumber: s.shipmentNumber,
      shipmentDate: s.shipmentDate ? s.shipmentDate.split('T')[0] : '',
      shipmentStatus: s.shipmentStatus,
      destination: s.destination,
      supplierCode: s.supplierCode,
    })
    setEditing(s.shipmentNumber)
  }

  const handleDelete = async (number) => {
    if (!window.confirm('Delete this shipment?')) return
    try {
      await api.delete(`/shipments/${number}`)
      setMessage('Shipment deleted')
      fetchShipments()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error deleting shipment')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Shipment Management</h1>
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Shipment' : 'Add New Shipment'}</h2>
        {message && <p className="mb-4 text-sm text-green-600">{message}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="shipmentNumber" placeholder="Shipment Number" value={form.shipmentNumber} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="shipmentDate" type="date" value={form.shipmentDate} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <select name="shipmentStatus" value={form.shipmentStatus} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none">
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <input name="destination" placeholder="Destination" value={form.destination} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <select name="supplierCode" value={form.supplierCode} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required>
            <option value="">Select Supplier</option>
            {suppliers.map((s) => <option key={s.supplierCode} value={s.supplierCode}>{s.supplierCode} - {s.supplierName}</option>)}
          </select>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="bg-orange-600 text-white px-6 py-2.5 rounded-lg hover:bg-orange-700 transition">{editing ? 'Update' : 'Save'} Shipment</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'Pending', destination: '', supplierCode: '' }) }} className="bg-gray-500 text-white px-6 py-2.5 rounded-lg hover:bg-gray-600 transition">Cancel</button>}
          </div>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Shipment List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 font-medium">Number</th>
                <th className="text-left py-3 px-4 font-medium">Date</th>
                <th className="text-left py-3 px-4 font-medium">Status</th>
                <th className="text-left py-3 px-4 font-medium">Destination</th>
                <th className="text-left py-3 px-4 font-medium">Supplier</th>
                <th className="text-left py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shipments.length === 0 ? (
                <tr><td colSpan="6" className="py-4 text-center text-gray-500">No shipments found</td></tr>
              ) : shipments.map((s) => (
                <tr key={s.shipmentNumber} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{s.shipmentNumber}</td>
                  <td className="py-3 px-4">{s.shipmentDate ? new Date(s.shipmentDate).toLocaleDateString() : ''}</td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs ${s.shipmentStatus === 'Delivered' ? 'bg-green-100 text-green-700' : s.shipmentStatus === 'In Transit' ? 'bg-blue-100 text-blue-700' : s.shipmentStatus === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{s.shipmentStatus}</span></td>
                  <td className="py-3 px-4">{s.destination}</td>
                  <td className="py-3 px-4">{s.supplierCode}</td>
                  <td className="py-3 px-4">
                    <button onClick={() => handleEdit(s)} className="text-blue-600 hover:underline mr-3">Edit</button>
                    <button onClick={() => handleDelete(s.shipmentNumber)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
