import React, { useState, useEffect } from 'react'
import api from '../api/axios'

export default function Supplier() {
  const [form, setForm] = useState({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' })
  const [suppliers, setSuppliers] = useState([])
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchSuppliers() }, [])

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers')
      setSuppliers(res.data)
    } catch (err) {
      console.error('Error fetching suppliers:', err)
    }
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      if (editing) {
        await api.put(`/suppliers/${editing}`, form)
        setMessage('Supplier updated successfully')
      } else {
        await api.post('/suppliers', form)
        setMessage('Supplier added successfully')
      }
      setForm({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' })
      setEditing(null)
      fetchSuppliers()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving supplier')
    }
  }

  const handleEdit = (s) => {
    setForm({ supplierCode: s.supplierCode, supplierName: s.supplierName, telephone: s.telephone, address: s.address, email: s.email })
    setEditing(s.supplierCode)
  }

  const handleDelete = async (code) => {
    if (!window.confirm('Delete this supplier?')) return
    try {
      await api.delete(`/suppliers/${code}`)
      setMessage('Supplier deleted')
      fetchSuppliers()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error deleting supplier')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Supplier Management</h1>
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Supplier' : 'Add New Supplier'}</h2>
        {message && <p className="mb-4 text-sm text-green-600">{message}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="supplierCode" placeholder="Supplier Code" value={form.supplierCode} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="supplierName" placeholder="Supplier Name" value={form.supplierName} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="telephone" placeholder="Telephone" value={form.telephone} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" required />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className="border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none md:col-span-2" required />
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition">{editing ? 'Update' : 'Save'} Supplier</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' }) }} className="bg-gray-500 text-white px-6 py-2.5 rounded-lg hover:bg-gray-600 transition">Cancel</button>}
          </div>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Supplier List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 font-medium">Code</th>
                <th className="text-left py-3 px-4 font-medium">Name</th>
                <th className="text-left py-3 px-4 font-medium">Telephone</th>
                <th className="text-left py-3 px-4 font-medium">Email</th>
                <th className="text-left py-3 px-4 font-medium">Address</th>
                <th className="text-left py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.length === 0 ? (
                <tr><td colSpan="6" className="py-4 text-center text-gray-500">No suppliers found</td></tr>
              ) : suppliers.map((s) => (
                <tr key={s.supplierCode} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{s.supplierCode}</td>
                  <td className="py-3 px-4">{s.supplierName}</td>
                  <td className="py-3 px-4">{s.telephone}</td>
                  <td className="py-3 px-4">{s.email}</td>
                  <td className="py-3 px-4">{s.address}</td>
                  <td className="py-3 px-4">
                    <button onClick={() => handleEdit(s)} className="text-blue-600 hover:underline mr-3">Edit</button>
                    <button onClick={() => handleDelete(s.supplierCode)} className="text-red-600 hover:underline">Delete</button>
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
