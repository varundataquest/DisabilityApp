const express = require('express');
const router = express.Router();
const Joi = require('joi');

// Mock data for demonstration
const reviews = [
  {
    id: '1',
    locationId: '1',
    userId: 'user1',
    userName: 'Sarah Johnson',
    rating: 5,
    comment: 'Excellent accessibility! Wide aisles, accessible restroom, and helpful staff.',
    accessibilityRating: {
      wheelchairAccessible: true,
      visualAccessible: true,
      hearingAccessible: false,
      cognitiveAccessible: true,
      parkingAccessible: true
    },
    helpful: 8,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    locationId: '1',
    userId: 'user2',
    userName: 'Mike Chen',
    rating: 4,
    comment: 'Good accessibility overall, but could use better lighting for visual accessibility.',
    accessibilityRating: {
      wheelchairAccessible: true,
      visualAccessible: false,
      hearingAccessible: false,
      cognitiveAccessible: true,
      parkingAccessible: true
    },
    helpful: 5,
    createdAt: '2024-01-20T14:15:00Z',
    updatedAt: '2024-01-20T14:15:00Z'
  }
];

// Validation schemas
const reviewSchema = Joi.object({
  locationId: Joi.string().required(),
  rating: Joi.number().min(1).max(5).required(),
  comment: Joi.string().min(1).max(1000).required(),
  accessibilityRating: Joi.object({
    wheelchairAccessible: Joi.boolean().required(),
    visualAccessible: Joi.boolean().required(),
    hearingAccessible: Joi.boolean().required(),
    cognitiveAccessible: Joi.boolean().required(),
    parkingAccessible: Joi.boolean().required()
  }).required()
});

// GET /api/reviews - Get reviews for a location
router.get('/', (req, res) => {
  try {
    const { locationId, page = 1, limit = 20 } = req.query;
    
    if (!locationId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'locationId is required'
      });
    }

    const locationReviews = reviews.filter(review => review.locationId === locationId);
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedReviews = locationReviews.slice(startIndex, endIndex);

    res.json({
      reviews: paginatedReviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: locationReviews.length,
        pages: Math.ceil(locationReviews.length / limit),
        hasMore: endIndex < locationReviews.length
      }
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch reviews'
    });
  }
});

// GET /api/reviews/:id - Get a specific review
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const review = reviews.find(r => r.id === id);

    if (!review) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Review not found'
      });
    }

    res.json(review);
  } catch (error) {
    console.error('Error fetching review:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch review'
    });
  }
});

// POST /api/reviews - Create a new review
router.post('/', (req, res) => {
  try {
    const { error, value } = reviewSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const newReview = {
      id: (reviews.length + 1).toString(),
      userId: 'current-user', // In real app, get from JWT token
      userName: 'Current User', // In real app, get from user data
      helpful: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...value
    };

    reviews.push(newReview);

    res.status(201).json(newReview);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to create review'
    });
  }
});

// PUT /api/reviews/:id - Update a review
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const reviewIndex = reviews.findIndex(r => r.id === id);

    if (reviewIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Review not found'
      });
    }

    const { error, value } = reviewSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const updatedReview = {
      ...reviews[reviewIndex],
      ...value,
      updatedAt: new Date().toISOString()
    };

    reviews[reviewIndex] = updatedReview;

    res.json(updatedReview);
  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to update review'
    });
  }
});

// DELETE /api/reviews/:id - Delete a review
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const reviewIndex = reviews.findIndex(r => r.id === id);

    if (reviewIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Review not found'
      });
    }

    reviews.splice(reviewIndex, 1);

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to delete review'
    });
  }
});

// POST /api/reviews/:id/helpful - Mark review as helpful
router.post('/:id/helpful', (req, res) => {
  try {
    const { id } = req.params;
    const reviewIndex = reviews.findIndex(r => r.id === id);

    if (reviewIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Review not found'
      });
    }

    reviews[reviewIndex].helpful += 1;

    res.json({
      helpful: reviews[reviewIndex].helpful
    });
  } catch (error) {
    console.error('Error marking review as helpful:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to mark review as helpful'
    });
  }
});

module.exports = router;
