import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function AdminAnalytics() {
  const [dateRange, setDateRange] = useState('30d')

  // Mock data for analytics
  const performanceData = [
    { name: 'Jan', parcels: 120, delivered: 108, failed: 12 },
    { name: 'Feb', parcels: 145, delivered: 138, failed: 7 },
    { name: 'Mar', parcels: 160, delivered: 156, failed: 4 },
    { name: 'Apr', parcels: 190, delivered: 185, failed: 5 },
    { name: 'May', parcels: 210, delivered: 205, failed: 5 },
  ]

  const sellerData = [
    { name: 'Seller A', parcels: 450, successful: 428, rate: '95.1%' },
    { name: 'Seller B', parcels: 380, successful: 361, rate: '94.9%' },
    { name: 'Seller C', parcels: 290, successful: 283, rate: '97.6%' },
    { name: 'Seller D', parcels: 210, successful: 200, rate: '95.2%' },
  ]

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>
      
      <div className="mb-6 flex gap-4">
        <select 
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Delivery Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="delivered" stackId="a" fill="#10b981" name="Delivered" />
              <Bar dataKey="failed" stackId="a" fill="#ef4444" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Success Rate Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="delivered" stroke="#10b981" name="Delivered" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Top Sellers Performance</h2>
        <table className="w-full border">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-2 text-left">Seller</th>
              <th className="p-2 text-left">Total Parcels</th>
              <th className="p-2 text-left">Delivered</th>
              <th className="p-2 text-left">Success Rate</th>
            </tr>
          </thead>
          <tbody>
            {sellerData.map((seller) => (
              <tr key={seller.name} className="border-b hover:bg-gray-50">
                <td className="p-2">{seller.name}</td>
                <td className="p-2">{seller.parcels}</td>
                <td className="p-2">{seller.successful}</td>
                <td className="p-2 font-bold text-green-600">{seller.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminAnalytics