import { useState, useEffect } from 'react'
import { API_BASE_URL } from '../lib/utils'

function AdminParcels() {
  const [parcels, setParcels] = useState([])
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    fetch(`${API_BASE_URL}/api/parcels`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(r => r.json())
    .then(data => setParcels(data))
    .catch(err => console.error(err))
  }, [])

  const filtered = parcels.filter(p => 
    p.trackingNumber?.includes(filter) || p.status?.includes(filter)
  )

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">All Parcels - Admin</h1>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter by tracking # or status"
        className="border p-2 mb-4 w-full"
      />
      <table className="w-full border">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-2">Tracking #</th>
            <th className="p-2">Status</th>
            <th className="p-2">Seller</th>
            <th className="p-2">Officer</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p: any) => (
            <tr key={p._id} className="border-b hover:bg-gray-50">
              <td className="p-2">{p.trackingNumber}</td>
              <td className="p-2">{p.status}</td>
              <td className="p-2">{p.seller?.name || 'N/A'}</td>
              <td className="p-2">{p.fieldOfficer?.name || 'Unassigned'}</td>
              <td className="p-2">{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminParcels