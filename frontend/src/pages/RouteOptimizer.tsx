import { useState } from 'react'

function RouteOptimizer() {
  const [routes] = useState([
    {
      id: 1,
      name: 'Downtown Route',
      stops: [
        { id: 1, address: '123 Main St', parcels: 3 },
        { id: 2, address: '456 Oak Ave', parcels: 2 },
        { id: 3, address: '789 Pine Rd', parcels: 4 },
      ],
      distance: '12.5 km',
      estimatedTime: '2.5 hours',
      status: 'active'
    },
    {
      id: 2,
      name: 'North Sector',
      stops: [
        { id: 4, address: '321 Elm St', parcels: 5 },
        { id: 5, address: '654 Maple Dr', parcels: 3 },
        { id: 6, address: '987 Cedar Ln', parcels: 2 },
      ],
      distance: '18.2 km',
      estimatedTime: '3.5 hours',
      status: 'pending'
    }
  ])

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Route Optimizer</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {routes.map((route) => (
          <div key={route.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold">{route.name}</h2>
                <span className={`inline-block px-3 py-1 rounded text-sm font-bold text-white ${
                  route.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                }`}>
                  {route.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mb-4 space-y-2 text-sm">
              <p><span className="font-bold">Distance:</span> {route.distance}</p>
              <p><span className="font-bold">Estimated Time:</span> {route.estimatedTime}</p>
              <p><span className="font-bold">Total Parcels:</span> {route.stops.reduce((sum, s) => sum + s.parcels, 0)}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded mb-4">
              <h3 className="font-bold mb-3">Delivery Stops:</h3>
              <ol className="space-y-2">
                {route.stops.map((stop, idx) => (
                  <li key={stop.id} className="flex items-start gap-2">
                    <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-bold">{stop.address}</p>
                      <p className="text-sm text-gray-600">{stop.parcels} parcel(s)</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <button className="bg-blue-500 text-white p-2 w-full font-bold rounded hover:bg-blue-600">
              View on Map
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RouteOptimizer