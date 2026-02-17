# SHREE LAXMI - Creative Agency Website

A full-stack, production-ready creative agency website built with Next.js 14, React, and MongoDB.

## Features

### Frontend
- Modern, responsive UI with Tailwind CSS
- Smooth animations with Framer Motion
- Mobile-friendly navigation with hamburger menu
- Scroll-to-top functionality
- Interactive portfolio with filtering
- FAQ accordion
- Contact form with validation
- Testimonials carousel

### Backend
- RESTful API with Next.js API Routes
- MongoDB integration with Mongoose
- In-memory storage (fallback when no DB)
- Full CRUD operations for contacts
- Status management (new/read/replied)

### Admin Dashboard
- Comprehensive dashboard with statistics
- Contact management (view, reply, delete)
- Search and filter functionality
- Dark/Light mode toggle
- Data export to JSON
- Responsive design

## Tech Stack

- **Frontend:** React 18, Next.js 14, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons

## Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
```bash
cd shree-laxmi
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
shree-laxmi/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   └── contact/       # Contact endpoints
│   │   ├── admin/             # Admin dashboard
│   │   ├── components/        # React components
│   │   ├── layout.js          # Root layout
│   │   └── page.js           # Home page
│   ├── lib/                   # Utility functions
│   │   └── mongodb.js        # MongoDB connection
│   └── models/                # Mongoose models
│       └── Contact.js
├── public/                    # Static assets
├── .env.example              # Environment template
├── package.json
├── tailwind.config.js
└── next.config.js
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Railway

1. Create a new project on Railway
2. Connect your GitHub repository
3. Add MongoDB plugin
4. Deploy

### Render

1. Create a new web service
2. Connect your repository
3. Set build command: `npm run build`
4. Set start command: `npm run start`
5. Add MongoDB addon

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Secret for authentication |
| `NEXTAUTH_URL` | Your website URL |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contact` | Get all contacts |
| POST | `/api/contact` | Create new contact |
| PUT | `/api/contact/[id]` | Update contact status |
| DELETE | `/api/contact/[id]` | Delete single contact |
| DELETE | `/api/contact` | Delete all contacts |

## License

MIT
