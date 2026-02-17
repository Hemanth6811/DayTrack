# DayTrack - Daily Routine & Habit Tracker

A modern, full-stack daily routine and habit tracking application built with React/Next.js and Node.js/Express.

## Features

- ✅ **Create, edit, and delete daily routines**
- ✅ **Organize by category** (Study, Health, Work, Personal, Other)
- ✅ **Set priority levels** (Low, Medium, High)
- ✅ **Schedule routines by time**
- ✅ **Track completion status**
- ✅ **Daily analytics dashboard** with progress tracking
- ✅ **Filter by category and status**
- ✅ **Reset daily progress**
- ✅ **Dark/Light theme support**
- ✅ **Responsive design** (Mobile, Tablet, Desktop)
- ✅ **Real-time notifications**

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Lucide Icons** - Icons
- **next-themes** - Theme management
- **Sonner** - Toast notifications

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing

## Project Structure

```
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with theme provider
│   ├── page.tsx                 # Main dashboard page
│   └── globals.css              # Global styles and theme
├── components/                   # React components
│   ├── routine-form.tsx         # Form for creating/editing routines
│   ├── routine-item.tsx         # Individual routine card
│   ├── routine-list.tsx         # List of routines grouped by category
│   ├── analytics-dashboard.tsx  # Daily progress analytics
│   ├── theme-toggle.tsx         # Theme toggle button
│   └── ui/                      # shadcn/ui components
├── server/                       # Express backend
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   └── Routine.js           # Mongoose schema
│   ├── controllers/
│   │   └── routineController.js # Business logic
│   ├── routes/
│   │   └── routines.js          # API routes
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling
│   └── server.js                # Express app entry point
├── .env.example                  # Example environment variables
└── package.json                  # Dependencies and scripts
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or pnpm
- MongoDB (local or MongoDB Atlas)

### 1. Clone and Install Dependencies

```bash
# Install all dependencies
npm install
# or
pnpm install
```

### 2. Configure Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

#### Backend (server/.env)
```bash
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/daytrack
# or for MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/daytrack

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### 3. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Make sure MongoDB is running on your machine
mongod
```

#### Option B: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Add your IP address to the IP Whitelist
4. Create a database user
5. Copy the connection string and add it to `server/.env` as `MONGODB_URI`

### 4. Run Development Servers

#### Terminal 1 - Frontend (Next.js)
```bash
npm run dev
# Runs on http://localhost:3000
```

#### Terminal 2 - Backend (Express)
```bash
npm run dev:backend
# Runs on http://localhost:5000
```

#### Or run both together (requires concurrently)
```bash
npm run dev:all
```

## API Endpoints

All endpoints are prefixed with `/api/routines`

### Routines CRUD
- `GET /` - Get all routines (with optional filters)
  - Query params: `category`, `priority`, `completed`
- `GET /:id` - Get a specific routine
- `POST /` - Create a new routine
- `PUT /:id` - Update a routine
- `DELETE /:id` - Delete a routine

### Analytics
- `GET /analytics` - Get daily analytics and completion statistics

### Maintenance
- `POST /reset-daily` - Reset all completed routines for the day

## Example API Requests

### Create a routine
```bash
curl -X POST http://localhost:5000/api/routines \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Morning Exercise",
    "description": "30 minutes of cardio",
    "category": "health",
    "priority": "high",
    "time": "06:00"
  }'
```

### Mark routine as complete
```bash
curl -X PUT http://localhost:5000/api/routines/{id} \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Get analytics
```bash
curl http://localhost:5000/api/routines/analytics
```

## Deployment

### Frontend (Next.js on Vercel)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Set environment variable: `NEXT_PUBLIC_API_URL` to your backend URL
   - Deploy

### Backend (Node.js/Express)

#### Option A: Railway
1. Go to [railway.app](https://railway.app)
2. Create new project
3. Connect GitHub repository or upload code
4. Add MongoDB plugin
5. Set environment variables:
   - `MONGODB_URI` (auto-filled if using Railway MongoDB)
   - `CORS_ORIGIN` = your frontend URL
   - `NODE_ENV` = production
6. Deploy

#### Option B: Render
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Set runtime: Node
5. Add build command: `npm install`
6. Add start command: `npm run start:backend`
7. Add environment variables
8. Deploy

#### Option C: Heroku
```bash
# Install Heroku CLI
heroku login
heroku create daytrack-api
heroku config:set MONGODB_URI="your_mongodb_uri"
heroku config:set CORS_ORIGIN="your_frontend_url"
git push heroku main
```

## Development Tips

### Adding a New Routine Field
1. Update Mongoose schema in `server/models/Routine.js`
2. Update form in `components/routine-form.tsx`
3. Update display in `components/routine-item.tsx`
4. Update API handling in `app/page.tsx`

### Customizing Colors
Edit the CSS variables in `app/globals.css`:
- Light mode: `:root` section
- Dark mode: `.dark` section

### Adding Categories
Update the enum in `server/models/Routine.js` and the select options in `components/routine-form.tsx`

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `MONGODB_URI` is correct
- Check if port 5000 is already in use

### Frontend can't connect to backend
- Make sure backend server is running
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify CORS is properly configured
- Check browser console for errors

### Database connection errors
- Verify MongoDB is running
- Check connection string format
- For MongoDB Atlas, ensure your IP is whitelisted

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
