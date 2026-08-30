# Livo Backend - Complete Setup Guide

## Step 1: Create a Free MongoDB Atlas Cluster

1. Go to https://www.mongodb.com/atlas and click **"Try Free"**
2. Sign up with your email (or Google/GitHub account)
3. Complete the onboarding:
   - Select **"M0 Free Tier"** cluster
   - Choose any cloud provider (AWS, GCP, Azure) and region closest to you
   - Click **"Create Cluster"** (takes 1-3 minutes)
4. Once created, click **"Connect"**
5. **Add your IP address:**
   - Click **"Add Your Current IP Address"** 
   - Or click **"Allow Access from Anywhere"** (0.0.0.0/0) for development
6. **Create a database user:**
   - Username: `livo_admin` (or any name)
   - Password: Create a strong password (save this!)
   - Click **"Create Database User"**
7. **Choose connection method:** Select **"Drivers"**
8. **Copy the connection string** - it looks like:
   ```
   mongodb+srv://livo_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `<password>` with the password you created.

## Step 2: Configure the Backend

Once you have your connection string, I'll update the `.env` file for you. Just paste the connection string here.

## Step 3: Seed the Admin User

After MongoDB is connected, I'll run:
```bash
cd backend && node src/scripts/seedAdmin.js
```

## Step 4: Log Into Admin Panel

- URL: http://localhost:3000/admin/
- Email: `admin@livo.app`
- Password: `Admin@123456`