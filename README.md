# ScamShield

Protect Yourself from Social Media Scammers. Verify accounts, detect scams, and stay safe across X, Instagram, Facebook, TikTok, and more.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** NextAuth.js (Credentials provider)
- **Icons:** React Icons (Font Awesome)

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB)
- npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd scamdetective
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables in `.env.local`:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/scamshield?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/                     # Next.js App Router pages
    page.tsx               # Home page
    layout.tsx             # Root layout with Navbar + Footer
    globals.css            # Global styles
    checker/               # Account verification tool
    platforms/             # Platform scam guides
    scam-database/         # Scam database search
    report/                # Report scammer form
    learn/                 # Educational resources
    login/                 # Sign in page
    register/              # Create account page
    dashboard/             # User dashboard (protected)
    api/                   # API routes
      auth/                # Authentication endpoints
      analyze/             # Account analysis endpoint
      reports/             # Reports CRUD
      scams/               # Scam database search
      user/profile/        # User profile management
  components/              # Reusable React components
  lib/                     # Library code (MongoDB, Auth)
  models/                  # Mongoose models
  utils/                   # Utility functions
  types/                   # TypeScript types
  middleware.ts            # Auth middleware
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| GET/POST | `/api/auth/[...nextauth]` | NextAuth session management |
| POST | `/api/analyze` | Analyze account for scam indicators |
| GET | `/api/reports` | List reports (with pagination) |
| POST | `/api/reports` | Create new report |
| GET | `/api/reports/[id]` | Get report details |
| DELETE | `/api/reports/[id]` | Delete report |
| GET | `/api/scams` | Search scam database |
| POST | `/api/scams` | Add account to scam database |
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |

## Deployment

### Deploy to Vercel

1. Push your code to a GitHub repository.

2. Connect the repository to Vercel:
   - Go to [vercel.com](https://vercel.com) and click "Add New Project"
   - Import your GitHub repository
   - Configure environment variables:
     - `MONGODB_URI`
     - `NEXTAUTH_SECRET`
     - `NEXTAUTH_URL`

3. Deploy! Vercel will automatically detect Next.js.

### Setting Up MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist your IP (or allow all for development)
4. Get your connection string and add to environment variables

## Future Development

### Phase 7: External API Integration
- Twitter/X API v2 for automatic account verification
- Instagram Graph API for profile and engagement checks
- Rate limiting handling and error management

### Phase 8: Machine Learning
- TensorFlow.js for client-side scam pattern detection
- Or Python microservice (FastAPI) for ML predictions
- Feature extraction from account data

### Phase 9: Real-time Updates
- Socket.IO server for WebSocket connections
- Live scam alert notifications
- Real-time scam report updates

### Phase 10: Browser Extension
- Chrome Extension (Manifest V3)
- Firefox Extension
- Content script for automatic scanning on platform pages

### Phase 11: Mobile App
- React Native / Expo
- Or Flutter
- WebView wrapper plus native features

## License

MIT
