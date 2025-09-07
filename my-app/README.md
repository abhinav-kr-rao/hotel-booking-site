# 🏨 Grand Palace Hotel - Complete Booking System

A comprehensive, modern hotel booking website built with Next.js 15, TypeScript, Tailwind CSS, and Supabase. Features full authentication, database integration, room management, and booking functionality.

## ✨ Features

### 🔐 Authentication & User Management

- **User Registration & Login** with email/password
- **Profile Management** with editable user information
- **Session Management** with automatic authentication state
- **Protected Routes** and role-based access
- **Row Level Security** for data protection

### 🏨 Hotel Management

- **Room Showcase** with detailed information and images
- **Room Search & Filtering** by dates, guests, and amenities
- **Availability Checking** to prevent double bookings
- **Dynamic Pricing** display and calculations
- **Image Galleries** with optimized Next.js Image components

### 📝 Booking System

- **Multi-step Booking Process** with form validation
- **Guest Information Collection** with comprehensive forms
- **Booking Management** for users to view their reservations
- **Status Tracking** (pending, confirmed, cancelled, completed)
- **Special Requests** handling

### 🎨 User Experience

- **Responsive Design** optimized for all devices
- **Modern UI/UX** with Tailwind CSS styling
- **Loading States** and error handling
- **Smooth Animations** and transitions
- **Accessibility Features** with proper semantic HTML

### 🗄️ Database Integration

- **Supabase Backend** with PostgreSQL database
- **Real-time Updates** with Supabase subscriptions
- **Data Validation** with TypeScript and Zod
- **Optimized Queries** with proper indexing
- **Automatic Backups** through Supabase

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **UI Components**: Heroicons, Headless UI
- **Forms**: React Hook Form with Zod validation
- **Date Handling**: React DatePicker, date-fns
- **Payments**: Stripe integration ready
- **Development**: ESLint, TypeScript strict mode

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free at [supabase.com](https://supabase.com))

### 1. Clone and Install

```bash
# Install dependencies
npm install
```

### 2. Supabase Setup

1. **Create a new Supabase project** at [supabase.com](https://supabase.com)
2. **Get your credentials** from Settings > API
3. **Create `.env.local`** in project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Database Setup

**Using Supabase Dashboard (Recommended)**

1. Go to SQL Editor in your Supabase dashboard
2. Copy and paste contents of `supabase/migrations/001_initial_schema.sql`
3. Click "Run" to create tables and policies
4. Copy and paste contents of `supabase/migrations/002_sample_data.sql`
5. Click "Run" to add sample room data

### 4. Configure Authentication

1. Go to Authentication > Settings in Supabase
2. Set Site URL: `http://localhost:3001`
3. Add Redirect URLs: `http://localhost:3001/**`

### 5. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3001` to see your hotel booking site!

## 📁 Project Structure

```
my-app/
├── app/
│   ├── auth/                    # Authentication pages
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Registration page
│   ├── components/              # Reusable components
│   │   ├── Header.tsx           # Navigation with auth
│   │   ├── Footer.tsx           # Site footer
│   │   └── BookingForm.tsx      # Booking form component
│   ├── contexts/                # React contexts
│   │   └── AuthContext.tsx      # Authentication state management
│   ├── lib/                     # Utility functions
│   │   └── database.ts          # Database operations
│   ├── types/                   # TypeScript definitions
│   │   └── index.ts             # Type definitions
│   ├── utils/supabase/          # Supabase configuration
│   │   ├── client.ts            # Client-side Supabase
│   │   ├── server.ts            # Server-side Supabase
│   │   └── middleware.ts        # Auth middleware
│   ├── booking/page.tsx         # Booking management page
│   ├── contact/page.tsx         # Contact page
│   ├── dining/page.tsx          # Restaurant information
│   ├── facilities/page.tsx      # Hotel amenities
│   ├── gallery/page.tsx         # Image gallery
│   ├── profile/page.tsx         # User profile management
│   ├── rooms/page.tsx           # Room listings
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Home page
├── supabase/
│   └── migrations/              # Database schema and data
│       ├── 001_initial_schema.sql
│       └── 002_sample_data.sql
├── middleware.ts                # Next.js middleware for auth
├── next.config.ts               # Next.js configuration
├── SUPABASE_SETUP.md           # Detailed setup instructions
└── README.md                    # This file
```

## 📊 Database Schema

### Core Tables

- **`profiles`** - Extended user information
- **`rooms`** - Hotel room data with amenities and pricing
- **`bookings`** - Reservation data with guest details
- **`reviews`** - Guest reviews and ratings

### Security Features

- **Row Level Security (RLS)** enabled on all tables
- **User-specific data access** with proper policies
- **Public read access** for available rooms and verified reviews
- **Audit trails** with created_at/updated_at timestamps

## 🎯 Key Features Implementation

### Authentication Flow

1. **Registration**: Email/password with profile creation
2. **Login**: Session management with automatic redirects
3. **Profile**: Editable user information and booking history
4. **Security**: Protected routes and data access controls

### Booking Process

1. **Search**: Date range and guest count filtering
2. **Selection**: Room choice with availability checking
3. **Details**: Guest information and special requests
4. **Confirmation**: Booking creation and status tracking

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Add environment variables** in Vercel dashboard
3. **Update Supabase settings**:
   - Site URL: `https://your-domain.vercel.app`
   - Redirect URLs: `https://your-domain.vercel.app/**`

## 🔐 Environment Variables

Required for production:

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key

# Optional: For enhanced functionality
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
```

## 🐛 Troubleshooting

### Common Issues

**Authentication not working?**

- Check environment variables
- Verify Supabase URL and redirect settings
- Ensure migrations ran successfully

**Database errors?**

- Confirm schema migration completion
- Check RLS policies are properly set
- Verify user permissions

**Styling issues?**

- Ensure Tailwind CSS is properly configured
- Check for CSS conflicts
- Verify responsive breakpoints

## 🚧 Future Enhancements

### Immediate Opportunities

- **Payment Integration**: Complete Stripe implementation
- **Email Notifications**: Booking confirmations and reminders
- **Admin Dashboard**: Room and booking management interface
- **Advanced Search**: Location, price range, amenities filtering

### Advanced Features

- **Real-time Availability**: Live booking updates
- **Dynamic Pricing**: Seasonal and demand-based pricing
- **Loyalty Program**: Points and rewards system
- **Mobile App**: React Native version

---

**Status**: ✅ Production Ready  
**Last Updated**: January 2025  
**Version**: 1.0.0

For detailed setup instructions, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
