import { useState, useEffect } from 'react'

function ParcelScanner() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [scannedParcels, setScannedParcels] = useState<any[]>([])
  const [status, setStatus] = useState('picked-up')

  const handleScan = () => {
    if (trackingNumber.trim()) {
      const parcel = {
        trackingNumber,
        status,
        timestamp: new Date().toLocaleTimeString(),
        location: 'Downtown Area'
      }
      setScannedParcels([...scannedParcels, parcel])
      setTrackingNumber('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleScan()
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Parcel Scanner</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-4">Scan Parcel</h2>
        <input
          type="text"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Scan tracking number or enter manually"
          className="border p-3 w-full mb-4 text-lg"
          autoFocus
        />
        
        <div className="mb-4">
          <label className="block font-bold mb-2">Update Status:</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2 w-full"
          >
            <option value="picked-up">Picked Up</option>
            <option value="out-for-delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
            <option value="failed">Delivery Failed</option>
          </select>
        </div>

        <button
          onClick={handleScan}
          className="bg-blue-500 text-white p-3 w-full font-bold rounded hover:bg-blue-600"
        >
          Update Status
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Scanned Parcels Today ({scannedParcels.length})</h2>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {scannedParcels.length === 0 ? (
            <p className="text-gray-500">No parcels scanned yet</p>
          ) : (
            scannedParcels.map((parcel, idx) => (
              <div key={idx} className="border p-3 rounded bg-gray-50">
                <p className="font-bold">{parcel.trackingNumber}</p>
                <div className="text-sm text-gray-600 flex justify-between mt-1">
                  <span>{parcel.status.toUpperCase()}</span>
                  <span>{parcel.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ParcelScanner