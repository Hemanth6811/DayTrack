# DayTrack - Quick Start Guide

## 30-Second Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment Files

Create `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/daytrack
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB (if running locally)
```bash
mongod
```

Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) for a cloud database.

### 4. Run Development Servers

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Opens at `http://localhost:3000`

**Terminal 2 - Backend:**
```bash
npm run dev:backend
```
Runs at `http://localhost:5000`

## That's It!

Your DayTrack app is ready to use. Start creating routines and tracking your daily habits!

## Next Steps

- Create your first routine by clicking "+ Add Routine"
- Set different categories (Study, Health, Work, Personal)
- Mark routines as complete throughout the day
- Check the progress dashboard for analytics
- Toggle between dark/light theme in the top-right corner

## Need Help?

See the full [README.md](./README.md) for detailed documentation, API endpoints, and deployment instructions.

## Troubleshooting

**Backend won't connect to MongoDB?**
- Make sure MongoDB is running (`mongod` command)
- Check your `MONGODB_URI` in `server/.env`
- For MongoDB Atlas, ensure your IP is whitelisted

**Frontend can't reach backend?**
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Open browser DevTools to see network errors

**Port already in use?**
- Frontend: Change port with `next dev -p 3001`
- Backend: Change port in `server/.env` and update `NEXT_PUBLIC_API_URL`
