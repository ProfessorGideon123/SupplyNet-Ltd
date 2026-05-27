import React, { useState, useEffect } from 'react'
import api from '../api/axios'

const statuses = ['Pending', 'In Progress', 'Completed', 'Failed']

export default function Delivery() {
  const [form, setForm] = useState({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', shipmentNumber: '' })
  const [deliveries, setDeliveries] = useState([])
  const [shipments, setShipments] = useState([])
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchDeliveries(); fetchShipments() }, [])

  const fetchDeliveries = async () => {
    try {
      const res = await api.get('/deliveries')
      setDeliveries(res.data)
    } catch (err) { console.error(err) }
  }

  const fetchShipments = async () => {
    try {
      const res = await api.get('/shipments')
      setShipments(res.data)
    } catch (err) { console.error(err) }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      if (editing) {
        await api.put(`/deliveries/${editing}`, { ...form, quantityDelivered: Number(form.quantityDelivered) })
        setMessage('Delivery updated successfully')
      } else {
        await api.post('/deliveries', { ...form, quantityDelivered: Number(form.quantityDelivered) })
        setMessage('Delivery added successfully')
      }
      setForm({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', shipmentNumber: '' })
      setEditing(null)
      fetchDeliveries()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving delivery')
    }
  }

  const handleEdit = (d) => {
    setForm({
      deliveryCode: d.deliveryCode,
      deliveryDate: d.deliveryDate ? d.deliveryDate.split('T')[0] : '',
      quantityDelivered: d.quantityDelivered,
      deliveryStatus: d.deliveryStatus,
      shipmentNumber: d.shipmentNumber,
    })
    setEditing(d.deliveryCode)
  }

  const handleDelete = async (code) => {
    if (!window.confirm('Delete this delivery?')) return
    try {
      await api.delete(`/deliveries/${code}`)
      setMessage('Delivery deleted')
      fetchDeliveries()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error deleting delivery')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Delivery Management</h1>
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Delivery' : 'Add New Delivery'}</h2>
        {message && <p className="mb-4 text-sm text-green-600">{message}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="deliveryCode" placeholder="Delivery Code" value={form.deliveryCode} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="deliveryDate" type="date" value={form.deliveryDate} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <select name="deliveryStatus" value={form.deliveryStatus} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none">
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <input name="quantityDelivered" type="number" placeholder="Quantity Delivered" value={form.quantityDelivered} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <select name="shipmentNumber" value={form.shipmentNumber} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required>
            <option value="">Select Shipment</option>
            {shipments.map((s) => <option key={s.shipmentNumber} value={s.shipmentNumber}>{s.shipmentNumber} - {s.destination}</option>)}
          </select>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 transition">{editing ? 'Update' : 'Save'} Delivery</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', shipmentNumber: '' }) }} className="bg-gray-500 text-white px-6 py-2.5 rounded-lg hover:bg-gray-600 transition">Cancel</button>}
          </div>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Delivery List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 font-medium">Code</th>
                <th className="text-left py-3 px-4 font-medium">Date</th>
                <th className="text-left py-3 px-4 font-medium">Quantity</th>
                <th className="text-left py-3 px-4 font-medium">Status</th>
                <th className="text-left py-3 px-4 font-medium">Shipment</th>
                <th className="text-left py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.length === 0 ? (
                <tr><td colSpan="6" className="py-4 text-center text-gray-500">No deliveries found</td></tr>
              ) : deliveries.map((d) => (
                <tr key={d.deliveryCode} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{d.deliveryCode}</td>
                  <td className="py-3 px-4">{d.deliveryDate ? new Date(d.deliveryDate).toLocaleDateString() : ''}</td>
                  <td className="py-3 px-4">{d.quantityDelivered}</td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs ${d.deliveryStatus === 'Completed' ? 'bg-green-100 text-green-700' : d.deliveryStatus === 'In Progress' ? 'bg-blue-100 text-blue-700' : d.deliveryStatus === 'Failed' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{d.deliveryStatus}</span></td>
                  <td className="py-3 px-4">{d.shipmentNumber}</td>
                  <td className="py-3 px-4">
                    <button onClick={() => handleEdit(d)} className="text-blue-600 hover:underline mr-3">Edit</button>
                    <button onClick={() => handleDelete(d.deliveryCode)} className="text-red-600 hover:underline">Delete</button>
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
