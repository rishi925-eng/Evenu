# 🏗️ System Architecture

## High-Level Architecture

```
┌──────────────────────┐
│   Guest / Host User  │
│ (Web / Mobile App)   │
└─────────┬────────────┘
          │
          ▼
┌──────────────────────────────┐
│        FRONTEND (UI)          │
│  Next.js / React / Tailwind   │
│                               │
│ - Search & Discovery          │
│ - Booking Flow                │
│ - Host Dashboard              │
│ - AI Suggestions UI           │
└─────────┬────────────────────┘
          │ REST API
          ▼
┌──────────────────────────────┐
│        BACKEND API            │
│  Node.js / Express            │
│                               │
│ - Authentication (JWT)        │
│ - Listing Management          │
│ - Booking Engine              │
│ - Payment Processing          │
└──────┬───────────┬───────────┘
       │           │
       ▼           ▼
┌──────────────┐  ┌──────────────────┐
│   DATABASE   │  │   AI SERVICES     │
│ PostgreSQL   │  │ FastAPI (Python)  │
│              │  │                   │
│ - Users      │  │ - Space Matcher   │
│ - Homes      │  │ - Visualizer      │
│ - Bookings   │  │ - Pricing Engine  │
│ - Payments   │  │ - Risk Detection  │
└──────────────┘  └──────────────────┘
          │
          ▼
┌──────────────────────────────┐
│   THIRD-PARTY SERVICES        │
│                               │
│ - Razorpay (Payments)         │
│ - OpenAI (AI Models)          │
│ - Google Maps (Location)      │
│ - SMS/Email Notifications     │
└──────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **API Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT
- **Payment**: Razorpay SDK
- **Database Driver**: pg (PostgreSQL)

### AI Services
- **Framework**: FastAPI
- **ML/AI**: OpenAI GPT-4, DALL-E 3
- **NLP**: Embeddings (text-embedding-ada-002)
- **Compute**: Numpy, Scikit-learn

### Database
- **Primary**: PostgreSQL 15
- **Optional**: MongoDB (for logs)

### DevOps
- **Frontend**: Vercel
- **Backend**: Render / Railway
- **AI Services**: AWS EC2 / Azure
- **CI/CD**: GitHub Actions

## Data Flow

### Booking Flow
1. User searches for spaces → Frontend
2. Backend fetches listings from DB
3. AI Matcher analyzes and ranks spaces
4. AI Pricing calculates dynamic price
5. User selects space and books
6. AI Risk Detection assesses booking
7. Payment processed via Razorpay
8. Booking confirmed and stored

### AI Processing Pipeline
1. User input → Embedding generation
2. Semantic search across spaces
3. Scoring and ranking
4. Recommendation generation
5. Return results to user
