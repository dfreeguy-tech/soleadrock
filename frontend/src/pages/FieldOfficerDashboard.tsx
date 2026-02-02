import { useState } from 'react'

function FieldOfficerDashboard() {
  const [stats] = useState({
    todayDeliveries: 12,
    pendingDeliveries: 5,
    earnings: { pending: 450, mature: 1200, paid: 5600 }
  })

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Field Officer Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded-lg">
          <h3 className="text-lg font-bold">Today's Deliveries</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.todayDeliveries}</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg">
          <h3 className="text-lg font-bold">Pending</h3>
          <p className="text-3xl font-bold text-yellow-600">{stats.pendingDeliveries}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg">
          <h3 className="text-lg font-bold">Available Balance</h3>
          <p className="text-3xl font-bold text-green-600">₹{stats.earnings.mature + stats.earnings.paid}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-2xl font-bold mb-4">Earnings Breakdown</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3">Pending</td>
              <td className="p-3 text-right font-bold">₹{stats.earnings.pending}</td>
            </tr>
            <tr className="border-b">
              <td className="p-3">Mature</td>
              <td className="p-3 text-right font-bold">₹{stats.earnings.mature}</td>
            </tr>
            <tr className="bg-green-50">
              <td className="p-3 font-bold">Paid</td>
              <td className="p-3 text-right font-bold text-green-600">₹{stats.earnings.paid}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Today's Routes</h2>
        <div className="space-y-3">
          <div className="border p-3 rounded hover:bg-gray-50 cursor-pointer">
            <p className="font-bold">Route 1: Downtown Area</p>
            <p className="text-sm text-gray-600">5 parcels | Est. 2 hours</p>
          </div>
          <div className="border p-3 rounded hover:bg-gray-50 cursor-pointer">
            <p className="font-bold">Route 2: North Sector</p>
            <p className="text-sm text-gray-600">7 parcels | Est. 3 hours</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FieldOfficerDashboard