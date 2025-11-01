# Cindrella The Family Spa - Backend

This folder contains the Node.js + Express backend for the Cindrella Spa Management app.

Quick start (Windows PowerShell):

1. Install dependencies

```powershell
cd backend
npm install
```

2. Configure environment

Create a `.env` file with these values:

```
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<your-secret-key-for-jwt-tokens>
```

**Note:** Make sure to set a strong JWT_SECRET in production. You can generate one using any random string generator.

3. Start server in development

```powershell
npm run dev
```

API endpoints are mounted under `/api`:

**Authentication:**
- `POST /api/auth/register` - register new user
- `POST /api/auth/login` - login user
- `GET /api/auth/me` - get current user (protected)

**Protected Endpoints:**
- `GET /api/services` - list services
- `POST /api/services` - create service
- `GET /api/staff` - list staff
- `POST /api/staff` - create staff
- `GET /api/clients` - list clients
- `POST /api/clients` - create client
- `GET /api/memberships` - list memberships
- `POST /api/memberships` - create membership
- `GET /api/bills` - list bills
- `POST /api/bills` - create bill

If you run the frontend locally, set `REACT_APP_API_URL` to `http://localhost:5000/api` (or your deployed backend URL).
