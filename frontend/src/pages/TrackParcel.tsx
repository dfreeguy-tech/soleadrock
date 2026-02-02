import { useState } from 'react'
import { API_BASE_URL } from '../lib/utils'

function TrackParcel() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [parcel, setParcel] = useState(null)

  const handleTrack = async () => {
    const res = await fetch(`${API_BASE_URL}/api/parcels/track/${trackingNumber}`)
    const data = await res.json()
    setParcel(data)
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Track Parcel</h1>
      <input
        type="text"
        value={trackingNumber}
        onChange={(e) => setTrackingNumber(e.target.value)}
        placeholder="Enter tracking number"
        className="border p-2 mb-4"
      />
      <button onClick={handleTrack} className="bg-blue-500 text-white p-2">Track</button>
      {parcel && (
        <div className="mt-4">
          <h2>Parcel Details</h2>
          <p>Status: {parcel.status}</p>
          <p>Seller: {parcel.seller?.name}</p>
          <p>Field Officer: {parcel.fieldOfficer?.name}</p>
          <h3>Status Updates</h3>
          <ul>
            {parcel.statusUpdates?.map((update: any) => (
              <li key={update._id}>
                {update.status} - {update.location} - {update.notes} - {new Date(update.timestamp).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TrackParcel