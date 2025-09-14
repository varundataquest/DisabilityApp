const express = require('express');
const router = express.Router();
const Joi = require('joi');

// Mock data for demonstration
const locations = [
  {
    id: '1',
    name: 'Downtown Coffee Shop',
    address: '123 Main St, Downtown',
    coordinates: { longitude: -74.0059, latitude: 40.7128 },
    accessibility: {
      wheelchairAccessible: true,
      visualAccessible: true,
      hearingAccessible: false,
      cognitiveAccessible: true,
      parkingAccessible: true,
    },
    rating: 4.5,
    reviews: 23,
    description: 'Fully accessible coffee shop with wide aisles, accessible restrooms, and braille menus.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop',
    category: 'Food & Drink',
    hours: 'Mon-Fri: 7AM-7PM, Sat-Sun: 8AM-6PM',
    phone: '+1-555-0123',
    website: 'https://example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'City Library',
    address: '456 Library Ave, Downtown',
    coordinates: { longitude: -74.0060, latitude: 40.7129 },
    accessibility: {
      wheelchairAccessible: true,
      visualAccessible: true,
      hearingAccessible: true,
      cognitiveAccessible: true,
      parkingAccessible: true,
    },
    rating: 4.8,
    reviews: 45,
    description: 'Modern library with full accessibility features including assistive technology and quiet spaces.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    category: 'Education',
    hours: 'Mon-Thu: 9AM-9PM, Fri-Sat: 9AM-5PM, Sun: 1PM-5PM',
    phone: '+1-555-0456',
    website: 'https://library.example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Community Center',
    address: '789 Community Blvd, Midtown',
    coordinates: { longitude: -74.0058, latitude: 40.7130 },
    accessibility: {
      wheelchairAccessible: true,
      visualAccessible: false,
      hearingAccessible: true,
      cognitiveAccessible: true,
      parkingAccessible: false,
    },
    rating: 3.2,
    reviews: 12,
    description: 'Community center with some accessibility features. Limited parking available.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
    category: 'Community',
    hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-5PM',
    phone: '+1-555-0789',
    website: 'https://community.example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Validation schemas
const locationSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  address: Joi.string().min(1).max(500).required(),
  coordinates: Joi.object({
    longitude: Joi.number().min(-180).max(180).required(),
    latitude: Joi.number().min(-90).max(90).required()
  }).required(),
  accessibility: Joi.object({
    wheelchairAccessible: Joi.boolean().required(),
    visualAccessible: Joi.boolean().required(),
    hearingAccessible: Joi.boolean().required(),
    cognitiveAccessible: Joi.boolean().required(),
    parkingAccessible: Joi.boolean().required()
  }).required(),
  description: Joi.string().max(1000).optional(),
  category: Joi.string().max(100).optional(),
  hours: Joi.string().max(200).optional(),
  phone: Joi.string().max(20).optional(),
  website: Joi.string().uri().optional()
});

const searchSchema = Joi.object({
  query: Joi.string().max(255).optional(),
  wheelchairAccessible: Joi.boolean().optional(),
  visualAccessible: Joi.boolean().optional(),
  hearingAccessible: Joi.boolean().optional(),
  cognitiveAccessible: Joi.boolean().optional(),
  parkingAccessible: Joi.boolean().optional(),
  category: Joi.string().max(100).optional(),
  minRating: Joi.number().min(0).max(5).optional(),
  lat: Joi.number().min(-90).max(90).optional(),
  lng: Joi.number().min(-180).max(180).optional(),
  radius: Joi.number().min(0).max(100).optional(), // in kilometers
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(20)
});

// GET /api/locations - Get all locations with optional filtering
router.get('/', (req, res) => {
  try {
    const { error, value } = searchSchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const {
      query,
      wheelchairAccessible,
      visualAccessible,
      hearingAccessible,
      cognitiveAccessible,
      parkingAccessible,
      category,
      minRating,
      lat,
      lng,
      radius,
      page,
      limit
    } = value;

    let filteredLocations = [...locations];

    // Text search
    if (query) {
      const searchTerm = query.toLowerCase();
      filteredLocations = filteredLocations.filter(location =>
        location.name.toLowerCase().includes(searchTerm) ||
        location.address.toLowerCase().includes(searchTerm) ||
        location.description.toLowerCase().includes(searchTerm)
      );
    }

    // Accessibility filters
    if (wheelchairAccessible !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.accessibility.wheelchairAccessible === wheelchairAccessible
      );
    }
    if (visualAccessible !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.accessibility.visualAccessible === visualAccessible
      );
    }
    if (hearingAccessible !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.accessibility.hearingAccessible === hearingAccessible
      );
    }
    if (cognitiveAccessible !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.accessibility.cognitiveAccessible === cognitiveAccessible
      );
    }
    if (parkingAccessible !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.accessibility.parkingAccessible === parkingAccessible
      );
    }

    // Category filter
    if (category) {
      filteredLocations = filteredLocations.filter(location =>
        location.category?.toLowerCase() === category.toLowerCase()
      );
    }

    // Rating filter
    if (minRating !== undefined) {
      filteredLocations = filteredLocations.filter(location =>
        location.rating >= minRating
      );
    }

    // Distance filter (simplified - in real app, use proper geospatial queries)
    if (lat && lng && radius) {
      filteredLocations = filteredLocations.filter(location => {
        const distance = calculateDistance(
          lat, lng,
          location.coordinates.latitude,
          location.coordinates.longitude
        );
        return distance <= radius;
      });
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedLocations = filteredLocations.slice(startIndex, endIndex);

    res.json({
      locations: paginatedLocations,
      pagination: {
        page,
        limit,
        total: filteredLocations.length,
        pages: Math.ceil(filteredLocations.length / limit),
        hasMore: endIndex < filteredLocations.length
      }
    });
  } catch (error) {
    console.error('Error fetching locations:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch locations'
    });
  }
});

// GET /api/locations/:id - Get a specific location
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const location = locations.find(loc => loc.id === id);

    if (!location) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Location not found'
      });
    }

    res.json(location);
  } catch (error) {
    console.error('Error fetching location:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch location'
    });
  }
});

// POST /api/locations - Create a new location
router.post('/', (req, res) => {
  try {
    const { error, value } = locationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const newLocation = {
      id: (locations.length + 1).toString(),
      ...value,
      rating: 0,
      reviews: 0,
      image: value.image || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    locations.push(newLocation);

    res.status(201).json(newLocation);
  } catch (error) {
    console.error('Error creating location:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to create location'
    });
  }
});

// PUT /api/locations/:id - Update a location
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const locationIndex = locations.findIndex(loc => loc.id === id);

    if (locationIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Location not found'
      });
    }

    const { error, value } = locationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const updatedLocation = {
      ...locations[locationIndex],
      ...value,
      updatedAt: new Date().toISOString()
    };

    locations[locationIndex] = updatedLocation;

    res.json(updatedLocation);
  } catch (error) {
    console.error('Error updating location:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to update location'
    });
  }
});

// DELETE /api/locations/:id - Delete a location
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const locationIndex = locations.findIndex(loc => loc.id === id);

    if (locationIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Location not found'
      });
    }

    locations.splice(locationIndex, 1);

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting location:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to delete location'
    });
  }
});

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

module.exports = router;
