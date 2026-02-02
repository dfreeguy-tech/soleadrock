import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../lib/utils'

function CreateShipment() {
  const [productName, setProductName] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [recipientCity, setRecipientCity] = useState('')
  const navigate = useNavigate()

  const handleCreate = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE_URL}/api/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productDetails: { name: productName },
          recipientDetails: { name: recipientName, city: recipientCity }
        })
      })
      if (res.ok) {
        navigate('/seller-dashboard')
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h1 className="text-3xl font-bold mb-8">Create Shipment</h1>
      <input
        type="text"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        placeholder="Product Name"
        className="border p-2 mb-4 w-full"
      />
      <input
        type="text"
        value={recipientName}
        onChange={(e) => setRecipientName(e.target.value)}
        placeholder="Recipient Name"
        className="border p-2 mb-4 w-full"
      />
      <input
        type="text"
        value={recipientCity}
        onChange={(e) => setRecipientCity(e.target.value)}
        placeholder="City"
        className="border p-2 mb-4 w-full"
      />
      <button onClick={handleCreate} className="bg-green-500 text-white p-2 w-full">Create</button>
    </div>
  )
}

export default CreateShipment