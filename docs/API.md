# AccessiMap API Documentation

## 🌐 Base URL
```
Production: https://api.accessimap.com
Development: http://localhost:5000
```

## 🔐 Authentication

AccessiMap uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 📍 Locations API

### Get Locations
Retrieve a list of locations with optional filtering.

```http
GET /api/locations
```

#### Query Parameters
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `query` | string | Search term for name, address, or description | `coffee` |
| `wheelchairAccessible` | boolean | Filter by wheelchair accessibility | `true` |
| `visualAccessible` | boolean | Filter by visual accessibility | `true` |
| `hearingAccessible` | boolean | Filter by hearing accessibility | `true` |
| `cognitiveAccessible` | boolean | Filter by cognitive accessibility | `true` |
| `parkingAccessible` | boolean | Filter by accessible parking | `true` |
| `category` | string | Filter by location category | `restaurant` |
| `minRating` | number | Minimum rating (1-5) | `4.0` |
| `lat` | number | Latitude for location-based search | `40.7128` |
| `lng` | number | Longitude for location-based search | `-74.0059` |
| `radius` | number | Search radius in kilometers | `5` |
| `page` | number | Page number (default: 1) | `1` |
| `limit` | number | Results per page (default: 20) | `20` |

#### Example Request
```http
GET /api/locations?wheelchairAccessible=true&minRating=4.0&lat=40.7128&lng=-74.0059&radius=5
```

#### Example Response
```json
{
  "locations": [
    {
      "id": "1",
      "name": "Downtown Coffee Shop",
      "address": "123 Main St, Downtown",
      "coordinates": {
        "longitude": -74.0059,
        "latitude": 40.7128
      },
      "accessibility": {
        "wheelchairAccessible": true,
        "visualAccessible": true,
        "hearingAccessible": false,
        "cognitiveAccessible": true,
        "parkingAccessible": true
      },
      "rating": 4.5,
      "reviews": 23,
      "description": "Fully accessible coffee shop with wide aisles, accessible restrooms, and braille menus.",
      "image": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
      "category": "Food & Drink",
      "hours": "Mon-Fri: 7AM-7PM, Sat-Sun: 8AM-6PM",
      "phone": "+1-555-0123",
      "website": "https://example.com",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "pages": 1,
    "hasMore": false
  }
}
```

### Get Single Location
Retrieve details for a specific location.

```http
GET /api/locations/{id}
```

#### Example Response
```json
{
  "id": "1",
  "name": "Downtown Coffee Shop",
  "address": "123 Main St, Downtown",
  "coordinates": {
    "longitude": -74.0059,
    "latitude": 40.7128
  },
  "accessibility": {
    "wheelchairAccessible": true,
    "visualAccessible": true,
    "hearingAccessible": false,
    "cognitiveAccessible": true,
    "parkingAccessible": true
  },
  "rating": 4.5,
  "reviews": 23,
  "description": "Fully accessible coffee shop with wide aisles, accessible restrooms, and braille menus.",
  "image": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
  "category": "Food & Drink",
  "hours": "Mon-Fri: 7AM-7PM, Sat-Sun: 8AM-6PM",
  "phone": "+1-555-0123",
  "website": "https://example.com",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Create Location
Add a new location to the database.

```http
POST /api/locations
```

#### Request Body
```json
{
  "name": "New Accessible Restaurant",
  "address": "456 Oak Street, Midtown",
  "coordinates": {
    "longitude": -74.0060,
    "latitude": 40.7129
  },
  "accessibility": {
    "wheelchairAccessible": true,
    "visualAccessible": true,
    "hearingAccessible": true,
    "cognitiveAccessible": true,
    "parkingAccessible": true
  },
  "description": "Fully accessible restaurant with excellent accommodations",
  "category": "Restaurant",
  "hours": "Mon-Sun: 11AM-10PM",
  "phone": "+1-555-0456",
  "website": "https://restaurant.example.com"
}
```

#### Response
```json
{
  "id": "4",
  "name": "New Accessible Restaurant",
  "address": "456 Oak Street, Midtown",
  "coordinates": {
    "longitude": -74.0060,
    "latitude": 40.7129
  },
  "accessibility": {
    "wheelchairAccessible": true,
    "visualAccessible": true,
    "hearingAccessible": true,
    "cognitiveAccessible": true,
    "parkingAccessible": true
  },
  "rating": 0,
  "reviews": 0,
  "description": "Fully accessible restaurant with excellent accommodations",
  "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
  "category": "Restaurant",
  "hours": "Mon-Sun: 11AM-10PM",
  "phone": "+1-555-0456",
  "website": "https://restaurant.example.com",
  "createdAt": "2024-01-20T15:30:00Z",
  "updatedAt": "2024-01-20T15:30:00Z"
}
```

## 💬 Reviews API

### Get Reviews
Retrieve reviews for a specific location.

```http
GET /api/reviews?locationId={locationId}
```

#### Query Parameters
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `locationId` | string | ID of the location | `1` |
| `page` | number | Page number (default: 1) | `1` |
| `limit` | number | Results per page (default: 20) | `20` |

#### Example Response
```json
{
  "reviews": [
    {
      "id": "1",
      "locationId": "1",
      "userId": "user1",
      "userName": "Sarah Johnson",
      "rating": 5,
      "comment": "Excellent accessibility! Wide aisles, accessible restroom, and helpful staff.",
      "accessibilityRating": {
        "wheelchairAccessible": true,
        "visualAccessible": true,
        "hearingAccessible": false,
        "cognitiveAccessible": true,
        "parkingAccessible": true
      },
      "helpful": 8,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "pages": 1,
    "hasMore": false
  }
}
```

### Create Review
Add a new review for a location.

```http
POST /api/reviews
```

#### Request Body
```json
{
  "locationId": "1",
  "rating": 4,
  "comment": "Great accessibility overall, but could use better lighting.",
  "accessibilityRating": {
    "wheelchairAccessible": true,
    "visualAccessible": false,
    "hearingAccessible": false,
    "cognitiveAccessible": true,
    "parkingAccessible": true
  }
}
```

## 👤 User API

### Get User Profile
Retrieve current user's profile information.

```http
GET /api/users/profile
```

#### Example Response
```json
{
  "id": "user1",
  "name": "Sarah Johnson",
  "email": "sarah@example.com",
  "accessibilityNeeds": ["wheelchair", "visual"],
  "preferences": {
    "highContrast": true,
    "largeText": false,
    "reducedMotion": false
  },
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### Update User Profile
Update current user's profile information.

```http
PUT /api/users/profile
```

#### Request Body
```json
{
  "name": "Sarah Johnson",
  "accessibilityNeeds": ["wheelchair", "visual", "hearing"],
  "preferences": {
    "highContrast": true,
    "largeText": true,
    "reducedMotion": false
  }
}
```

## 🔐 Authentication API

### Register User
Create a new user account.

```http
POST /api/auth/register
```

#### Request Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "accessibilityNeeds": ["wheelchair"],
  "preferences": {
    "highContrast": false,
    "largeText": false,
    "reducedMotion": false
  }
}
```

#### Response
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "user2",
    "name": "John Doe",
    "email": "john@example.com",
    "accessibilityNeeds": ["wheelchair"],
    "preferences": {
      "highContrast": false,
      "largeText": false,
      "reducedMotion": false
    },
    "createdAt": "2024-01-20T16:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login User
Authenticate user and receive JWT token.

```http
POST /api/auth/login
```

#### Request Body
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Response
```json
{
  "message": "Login successful",
  "user": {
    "id": "user2",
    "name": "John Doe",
    "email": "john@example.com",
    "accessibilityNeeds": ["wheelchair"],
    "preferences": {
      "highContrast": false,
      "largeText": false,
      "reducedMotion": false
    }
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 📊 Error Responses

### Validation Error (400)
```json
{
  "error": "Validation Error",
  "message": "Invalid email format"
}
```

### Unauthorized (401)
```json
{
  "error": "Unauthorized",
  "message": "Invalid email or password"
}
```

### Not Found (404)
```json
{
  "error": "Not Found",
  "message": "Location not found"
}
```

### Server Error (500)
```json
{
  "error": "Internal Server Error",
  "message": "Failed to process request"
}
```

## 🔄 Rate Limiting

The API implements rate limiting to ensure fair usage:

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: Rate limit information is included in response headers
- **Exceeded**: Returns 429 status code when limit is exceeded

## 📝 Data Models

### Location
```typescript
interface Location {
  id: string;
  name: string;
  address: string;
  coordinates: {
    longitude: number;
    latitude: number;
  };
  accessibility: {
    wheelchairAccessible: boolean;
    visualAccessible: boolean;
    hearingAccessible: boolean;
    cognitiveAccessible: boolean;
    parkingAccessible: boolean;
  };
  rating: number;
  reviews: number;
  description?: string;
  image?: string;
  category?: string;
  hours?: string;
  phone?: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}
```

### Review
```typescript
interface Review {
  id: string;
  locationId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  accessibilityRating: {
    wheelchairAccessible: boolean;
    visualAccessible: boolean;
    hearingAccessible: boolean;
    cognitiveAccessible: boolean;
    parkingAccessible: boolean;
  };
  helpful: number;
  createdAt: string;
  updatedAt: string;
}
```

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  accessibilityNeeds: string[];
  preferences: {
    highContrast: boolean;
    largeText: boolean;
    reducedMotion: boolean;
  };
  createdAt: string;
  updatedAt: string;
}
```

## 🧪 Testing the API

### Using cURL
```bash
# Get locations
curl -X GET "http://localhost:5000/api/locations?wheelchairAccessible=true"

# Create a review
curl -X POST "http://localhost:5000/api/reviews" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "locationId": "1",
    "rating": 5,
    "comment": "Great accessibility!",
    "accessibilityRating": {
      "wheelchairAccessible": true,
      "visualAccessible": true,
      "hearingAccessible": false,
      "cognitiveAccessible": true,
      "parkingAccessible": true
    }
  }'
```

### Using Postman
1. Import the API collection
2. Set the base URL to your server
3. Add authentication headers where required
4. Test each endpoint with sample data

## 📚 SDKs and Libraries

### JavaScript/TypeScript
```bash
npm install @accessimap/api-client
```

### Python
```bash
pip install accessimap-api
```

### React Hook
```typescript
import { useAccessiMap } from '@accessimap/react-hooks';

const { locations, loading, error } = useAccessiMap({
  wheelchairAccessible: true,
  lat: 40.7128,
  lng: -74.0059,
  radius: 5
});
```

## 🔗 Related Resources

- [Frontend Documentation](./FRONTEND.md)
- [Database Schema](./DATABASE.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)
