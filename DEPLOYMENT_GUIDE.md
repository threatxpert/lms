# Deployment Guide - Server Configuration

## Issues Fixed

1. **Double slashes in API URLs** - Fixed `//api` to `/api`
2. **Hardcoded URLs** - Replaced with environment variables
3. **CORS Configuration** - Updated to support production domains
4. **Admin User Creation** - Script ready for server deployment

## Environment Variables Setup

### Frontend (.env or .env.production)

```env
VITE_API_URL=https://lms.threatexpert.cloud/api
```

### Backend (.env)

```env
# Database
DATABASE_URL=your_postgres_connection_string

# Server
PORT=5003
NODE_ENV=production

# CORS - Add all frontend domains (comma-separated)
FRONTEND_URL=https://bodhbox.threatexpert.cloud,https://ims.threatexpert.cloud

# JWT Secret
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

## Creating Admin User on Server

### Option 1: Using the script (Recommended)

```bash
cd backend
npm run create-admin-server
```

This will:
- Connect to your production database
- Create or update admin user with:
  - Email: `admin@threatxpert.com`
  - Password: `Admin@123`
  - Role: `admin`
  - Approved: `true`

### Option 2: Manual creation via database

If the script doesn't work, you can manually create the admin user in your database:

```sql
INSERT INTO users (id, name, email, password, role, "isApproved", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'Admin User',
  'admin@threatxpert.com',
  '$2b$10$YourHashedPasswordHere', -- Use bcrypt to hash 'Admin@123'
  'admin',
  true,
  NOW(),
  NOW()
);
```

To hash the password, you can use Node.js:
```javascript
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('Admin@123', 10);
console.log(hash);
```

## CORS Configuration

The backend now supports multiple frontend domains. Make sure to set `FRONTEND_URL` in your backend `.env` file:

```env
FRONTEND_URL=https://bodhbox.threatexpert.cloud,https://ims.threatexpert.cloud
```

If you need to allow all origins (not recommended for production), you can modify `backend/src/index.js` to include `'*'` in the `allowedOrigins` array.

## Testing Admin Login

After creating the admin user, test login with:
- **Email**: `admin@threatxpert.com`
- **Password**: `Admin@123`

## Common Issues and Solutions

### 1. Admin login not working
- **Solution**: Run `npm run create-admin-server` in the backend directory
- **Check**: Verify the user exists in the database with `role='admin'` and `isApproved=true`

### 2. CORS errors
- **Solution**: Ensure `FRONTEND_URL` in backend `.env` includes your frontend domain
- **Check**: Verify the frontend domain matches exactly (including https/http)

### 3. API 404 errors
- **Solution**: Check that `VITE_API_URL` in frontend is set correctly
- **Check**: Verify no double slashes in URLs (should be `/api` not `//api`)

### 4. Login 403/401 errors
- **Solution**: Check backend logs for authentication errors
- **Check**: Verify JWT_SECRET is set in backend `.env`
- **Check**: Verify database connection is working

## Deployment Checklist

- [ ] Set `VITE_API_URL` in frontend environment
- [ ] Set `FRONTEND_URL` in backend environment
- [ ] Set `DATABASE_URL` in backend environment
- [ ] Set `JWT_SECRET` in backend environment
- [ ] Run `npm run create-admin-server` to create admin user
- [ ] Test admin login
- [ ] Test regular user login
- [ ] Verify CORS is working (check browser console)
- [ ] Verify all API endpoints are accessible
