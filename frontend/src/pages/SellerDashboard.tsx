import { useState, useEffect } from 'react'
import { API_BASE_URL } from '../lib/utils'

function SellerDashboard() {
  const [shipments, setShipments] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('token')
    fetch(`${API_BASE_URL}/api/parcels`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(r => r.json())
    .then(data => setShipments(data))
    .catch(err => console.error(err))
  }, [])

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Seller Dashboard</h1>
      <h2 className="text-xl font-bold mb-4">My Shipments</h2>
      <table className="w-full border">
        <thead>
          <tr className="border-b">
            <th className="p-2">Tracking #</th>
            <th className="p-2">Status</th>
            <th className="p-2">Recipient</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((s: any) => (
            <tr key={s._id} className="border-b">
              <td className="p-2">{s.trackingNumber}</td>
              <td className="p-2">{s.status}</td>
              <td className="p-2">{s.recipientDetails?.name}</td>
              <td className="p-2">{new Date(s.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SellerDashboard