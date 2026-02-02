import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import TrackParcel from './pages/TrackParcel'
import Login from './pages/Login'
import Register from './pages/Register'
import SellerDashboard from './pages/SellerDashboard'
import CreateShipment from './pages/CreateShipment'
import AdminParcels from './pages/AdminParcels'
import FieldOfficerDashboard from './pages/FieldOfficerDashboard'
import ParcelScanner from './pages/ParcelScanner'
import RouteOptimizer from './pages/RouteOptimizer'
import AdminAnalytics from './pages/AdminAnalytics'

function App() {
  return (
    <Router>
      <nav className="bg-blue-600 text-white p-4 mb-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Solead Rock LOGISTICS</h1>
          <div className="flex gap-4 text-sm">
            <a href="/" className="hover:text-gray-200">Track</a>
            <a href="/login" className="hover:text-gray-200">Login</a>
            <a href="/register" className="hover:text-gray-200">Register</a>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<TrackParcel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/create-shipment" element={<CreateShipment />} />
        <Route path="/admin-parcels" element={<AdminParcels />} />
        <Route path="/admin-analytics" element={<AdminAnalytics />} />
        <Route path="/field-officer-dashboard" element={<FieldOfficerDashboard />} />
        <Route path="/parcel-scanner" element={<ParcelScanner />} />
        <Route path="/route-optimizer" element={<RouteOptimizer />} />
      </Routes>
    </Router>
  )
}

export default App