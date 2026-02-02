# StorePilot


A comprehensive, open-source retail management system built for small to medium-sized businesses in India. Manage bills, customers, inventory, expenses, suppliers, and staff from a single platform with support for web and mobile.


## 🎯 Features


### Core Functionality
- **Bill Management** - Create, print, and track invoices with QR codes and UPI payment integration
- **Customer Management** - Maintain customer profiles, track purchases, and manage relationships
- **Inventory Management** - Real-time stock tracking, product management, and automated alerts
- **Expense Tracking** - Log and categorize business expenses for better financial management
- **Supplier Management** - Manage supplier details, purchase orders, and payment tracking
- **Staff Management** - Employee profiles, roles, and access control
- **Reports & Analytics** - Comprehensive business reports and financial dashboards
- **Multi-tenant Support** - Manage multiple stores from a single platform


### Technical Highlights
- **Multi-platform** - Web (Next.js), Mobile (React Native/Expo), and Backend API
- **Real-time Updates** - React Query for efficient data synchronization
- **Receipt Printing** - Generate and print bills with company branding
- **UPI Payment Integration** - Built-in UPI payment functionality for Indian businesses
- **Responsive Design** - Tailwind CSS for beautiful, mobile-friendly interfaces
- **REST API** - FastAPI backend with comprehensive API endpoints
- **Database Migrations** - Support for multi-tenant and UPI migrations


## 🏗️ Project Architecture


```
StorePilot/
├── backend/              # FastAPI Python backend
│   ├── app/
│   │   ├── main.py      # Application entry point
│   │   ├── auth.py      # Authentication logic
│   │   ├── database.py  # Database configuration
│   │   ├── models.py    # SQLAlchemy ORM models
│   │   ├── schemas.py   # Pydantic request/response schemas
│   │   └── routers/     # API endpoints (bills, customers, etc.)
│   ├── requirements.txt # Python dependencies
│   └── Dockerfile
│
├── frontend/            # Next.js 14 web application
│   ├── app/
│   │   ├── (auth)/      # Login and registration pages
│   │   ├── (dashboard)/ # Dashboard and business features
│   │   └── layout.tsx   # Root layout
│   ├── components/      # Reusable React components
│   ├── lib/            # Utility functions and API client
│   └── package.json
│
└── mobile/             # React Native (Expo) mobile app
   ├── app/
   │   ├── (tabs)/     # Tab navigation structure
   │   └── bill/       # Bill management screens
   ├── lib/           # Mobile-specific utilities
   └── package.json
```


## 🚀 Quick Start


### Prerequisites
- **Backend**: Python 3.11+, PostgreSQL
- **Frontend**: Node.js 18+, npm or yarn
- **Mobile**: Node.js 18+, Expo CLI
- **Git**: For version control


### Local Development Setup


#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/StorePilot.git
cd StorePilot
```


#### 2. Backend Setup (FastAPI)


```bash
cd backend


# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate


# Install dependencies
pip install -r requirements.txt


# Set up environment variables
cp .env.example .env  # Create .env from template (if available)
# Edit .env with your configuration:
# - DATABASE_URL: PostgreSQL connection string
# - SECRET_KEY: Generate a strong secret key
# - ALLOWED_ORIGINS: Frontend URL for CORS


# Run database migrations (if applicable)
python migrate_multitenant.py
python migrate_upi.py


# Create admin user
python create_admin.py


# Start the development server
uvicorn app.main:app --reload --port 8000
```


Backend will be available at: `http://localhost:8000`
API documentation (Swagger): `http://localhost:8000/docs`


#### 3. Frontend Setup (Next.js)


```bash
cd frontend


# Install dependencies
npm install
# or
yarn install


# Set up environment variables
cp .env.local.example .env.local  # If available
# Edit .env.local:
# NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1


# Start development server
npm run dev
# or
yarn dev
```


Frontend will be available at: `http://localhost:3000`


#### 4. Mobile Setup (React Native with Expo)


```bash
cd mobile


# Install dependencies
npm install
# or
yarn install


# Set up environment variables
cp .env.example .env  # If available
# Edit .env:
# EXPO_PUBLIC_API_URL=http://localhost:8000/api/v1


# Start Expo development server
npm start
# or
yarn start


# Open on iOS
i


# Open on Android
a


# Open on web
w
```


### Using Docker Compose


For a complete local setup with all services:


```bash
# Build and start all services
docker-compose up -d


# Stop all services
docker-compose down


# View logs
docker-compose logs -f
```


## 📦 Technology Stack


### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Authentication**: JWT
- **Validation**: Pydantic


### Frontend
- **Framework**: Next.js 14 (React 18)
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Notifications**: Sonner


### Mobile
- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **State Management**: React Query
- **Storage**: Async Storage
- **HTTP Client**: Axios


## 📱 API Documentation


The backend provides a RESTful API with the following main endpoints:


### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/logout` - User logout


### Bills
- `GET /api/v1/bills` - List bills
- `POST /api/v1/bills` - Create bill
- `GET /api/v1/bills/{id}` - Get bill details
- `PUT /api/v1/bills/{id}` - Update bill
- `DELETE /api/v1/bills/{id}` - Delete bill


### Customers
- `GET /api/v1/customers` - List customers
- `POST /api/v1/customers` - Create customer
- `GET /api/v1/customers/{id}` - Get customer details
- `PUT /api/v1/customers/{id}` - Update customer


### Products
- `GET /api/v1/products` - List products
- `POST /api/v1/products` - Create product


### Inventory, Expenses, Suppliers, Staff
Similar CRUD operations available for each resource.


For full API documentation, see `http://localhost:8000/docs` (Swagger UI) when running the backend.


---


