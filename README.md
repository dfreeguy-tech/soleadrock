# Solead Rock LOGISTICS

A full-stack logistics platform for managing parcels, sellers, field officers, and administrators with real-time tracking and route optimization.

## Features

### 👤 Public/Guest Users
- **Track Parcel**: Enter tracking number to view real-time status and delivery timeline
- See detailed updates including location, notes, and timestamps
- View assigned seller and field officer information

### 🏪 Sellers
- **Registration**: Multi-step form to register with business details
- **Dashboard**: Overview of shipments, statistics, and activity
- **Create Shipment**: Form to create parcels with product and recipient details
- **My Shipments**: View all parcels with filtering and search capabilities

### 🚚 Field Officers
- **Registration**: Register with personal details and assigned area
- **Dashboard**: Performance stats, recent updates, and earnings tracker
- **Parcel Scanner**: Quick status updates (picked up, out for delivery, delivered)
- **Route Optimizer**: Map-based tool to visualize delivery routes
- **Earnings Management**: Track pending, mature, and paid commissions

### 🛡️ Administrators
- **All Parcels**: Comprehensive table view with advanced filtering
- **Parcel Details**: Modal view with full history and timeline
- **Bulk Actions**: Update multiple parcels and assign to field officers
- **User Management**: Manage sellers and field officers
- **Analytics Dashboard**: Interactive charts showing performance metrics

## Tech Stack

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS for styling
- Shadcn UI components
- Lucide React icons
- React Router for navigation
- Recharts for analytics
- React Leaflet for maps
- HTML5 QR Code for scanning
- Framer Motion for animations
- Sonner for notifications
- Date-fns for date handling

**Backend:**
- Node.js + Express.js
- MongoDB (with mock data support for development)
- JWT authentication
- Bcryptjs for password hashing

## Getting Started

### Prerequisites
- Node.js v25.5.0+
- npm 11.8.0+

### Installation

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Running the Application

```bash
# Terminal 1: Start frontend (runs on http://localhost:5173)
cd frontend
npm run dev

# Terminal 2: Start backend (runs on http://localhost:5000)
cd backend
npm run dev
```

### Demo Credentials

**For Testing:**
- Go to http://localhost:5173 to access the app
- Track demo parcel with number: `TRK123`
- Register new accounts for sellers or field officers
- Login to access role-based dashboards

## Project Structure

```
.
├── frontend/               # React TypeScript frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── lib/           # Utilities
│   │   └── App.tsx        # Main app with routing
│   └── package.json
├── backend/               # Express API server
│   ├── server.js          # Main server file
│   ├── middleware/        # Auth middleware
│   ├── routes/            # API routes
│   ├── models/            # Data models
│   └── package.json
├── .vscode/
│   └── tasks.json         # VS Code tasks for running dev servers
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Parcels
- `GET /api/parcels` - Get all parcels (admin/seller)
- `POST /api/parcels` - Create new parcel (seller)
- `GET /api/parcels/track/:trackingNumber` - Track parcel (public)
- `PUT /api/parcels/:trackingNumber/status` - Update status (field officer)

### Dashboards
- `GET /api/seller/:sellerId/dashboard` - Seller dashboard data
- `GET /api/fieldofficer/:officerId/dashboard` - Field officer dashboard data

## Usage

### For Sellers
1. Register as a seller
2. Login to your dashboard
3. Create shipments with product and recipient details
4. Track shipment status in real-time

### For Field Officers
1. Register as a field officer
2. Login to view your dashboard
3. Use the parcel scanner to update status
4. View assigned routes and earnings

### For Administrators
1. Login with admin credentials
2. View all parcels in the comprehensive table
3. Filter and search parcels
4. View analytics and performance metrics
5. Manage user accounts

## 🚀 Deployment

### Quick Deploy
1. **Push to GitHub**: Commit and push your code to a GitHub repository
2. **Backend**: Deploy to [Railway](https://railway.app), [Render](https://render.com), or [Heroku](https://heroku.com)
3. **Frontend**: Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com)
4. **Database**: Set up MongoDB Atlas for production data

### Environment Setup
- Copy `.env.example` to `.env` in both frontend and backend folders
- Update `VITE_API_BASE_URL` in frontend/.env with your backend URL
- Set secure `JWT_SECRET` and `MONGO_URI` in backend/.env

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## Features in Development
- Real-time notifications
- Map integration with Google Maps API
- Advanced route optimization algorithm
- SMS/Email notifications
- Mobile app (React Native)
- Payment gateway integration

## License

This project is part of the Solead Rock LOGISTICS platform.