# AccessiMap Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Mapbox account (for mapping features)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/accessimap-hackathon.git
cd accessimap-hackathon
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install all project dependencies
npm run install:all
```

3. **Set up environment variables**
```bash
# Backend
cd backend
cp env.example .env
# Edit .env with your configuration

# Frontend
cd ../frontend
# Create .env.local with REACT_APP_MAPBOX_TOKEN=your_token
```

4. **Start development servers**
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:frontend  # Frontend on http://localhost:3000
npm run dev:backend   # Backend on http://localhost:5000
```

## 🏗️ Project Structure

```
accessimap-hackathon/
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── types/           # TypeScript type definitions
│   │   └── App.tsx          # Main application component
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Custom middleware
│   │   └── server.js        # Main server file
│   └── package.json
├── mobile/                  # React Native mobile app
├── docs/                    # Documentation
└── README.md
```

## 🎨 Frontend Development

### Key Technologies
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Mapbox GL JS** for interactive maps
- **Framer Motion** for animations
- **React Query** for data fetching

### Component Architecture
- `Header` - Navigation and user actions
- `MapComponent` - Interactive map with markers
- `LocationList` - List of accessible locations
- `SearchBar` - Location search functionality
- `FilterPanel` - Accessibility filters
- `AccessibilityInfo` - Detailed location information

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow accessibility best practices (WCAG 2.1 AA)
- Support high contrast and reduced motion preferences
- Ensure responsive design for all screen sizes

## 🔧 Backend Development

### Key Technologies
- **Node.js** with Express
- **PostgreSQL** with PostGIS for geospatial data
- **Redis** for caching and sessions
- **JWT** for authentication
- **Joi** for request validation

### API Endpoints

#### Locations
- `GET /api/locations` - Get locations with filtering
- `GET /api/locations/:id` - Get specific location
- `POST /api/locations` - Create new location
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location

#### Reviews
- `GET /api/reviews` - Get reviews for location
- `POST /api/reviews` - Create new review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Database Schema

#### Locations Table
```sql
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  coordinates POINT NOT NULL,
  accessibility JSONB NOT NULL,
  rating DECIMAL(3,2) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  description TEXT,
  category VARCHAR(100),
  hours VARCHAR(200),
  phone VARCHAR(20),
  website VARCHAR(500),
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Reviews Table
```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES locations(id),
  user_id UUID REFERENCES users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  accessibility_rating JSONB,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 📱 Mobile Development

### React Native Setup
```bash
cd mobile
npx create-expo-app . --template typescript
npm install @react-navigation/native @react-navigation/stack
npm install react-native-maps react-native-geolocation-service
```

### Key Features
- Offline map support
- GPS-based location services
- Push notifications for accessibility updates
- Voice navigation support
- Camera integration for accessibility photos

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test                    # Run tests
npm run test:coverage      # Run with coverage
npm run test:watch         # Watch mode
```

### Backend Testing
```bash
cd backend
npm test                   # Run tests
npm run test:coverage     # Run with coverage
```

### E2E Testing
```bash
npm run test:e2e          # Run end-to-end tests
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)
```bash
cd backend
# Configure environment variables
# Deploy with git push
```

### Database (Supabase/PlanetScale)
- Set up PostgreSQL with PostGIS extension
- Run migrations: `npm run migrate`
- Seed data: `npm run seed`

## 🔒 Security Considerations

- Input validation on all endpoints
- Rate limiting to prevent abuse
- CORS configuration for cross-origin requests
- JWT token expiration and refresh
- Password hashing with bcrypt
- SQL injection prevention with parameterized queries
- XSS protection with helmet.js

## ♿ Accessibility Features

### Frontend
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Reduced motion preferences
- Focus management

### Backend
- Accessible API responses
- Error messages in plain language
- Consistent response formats
- Proper HTTP status codes

## 📊 Performance Optimization

### Frontend
- Code splitting with React.lazy
- Image optimization
- Bundle size analysis
- Memoization for expensive calculations
- Virtual scrolling for large lists

### Backend
- Database query optimization
- Redis caching
- Response compression
- Connection pooling
- Index optimization

## 🐛 Debugging

### Frontend
- React Developer Tools
- Redux DevTools (if using Redux)
- Network tab for API calls
- Console logging

### Backend
- Node.js debugging with --inspect
- Database query logging
- Request/response logging
- Error tracking with Sentry

## 📈 Monitoring

### Metrics to Track
- API response times
- Error rates
- User engagement
- Accessibility feature usage
- Map interaction patterns

### Tools
- Application Performance Monitoring (APM)
- Error tracking
- User analytics
- Database performance monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

### Code Style
- Use Prettier for code formatting
- Follow ESLint rules
- Write meaningful commit messages
- Add JSDoc comments for functions
- Use TypeScript for type safety

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
