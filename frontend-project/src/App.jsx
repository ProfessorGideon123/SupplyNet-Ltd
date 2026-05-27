import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import Supplier from './components/Supplier'
import Shipment from './components/Shipment'
import Delivery from './components/Delivery'
import Reports from './components/Reports'

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="supplier" element={<Supplier />} />
        <Route path="shipment" element={<Shipment />} />
        <Route path="delivery" element={<Delivery />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  )
}
