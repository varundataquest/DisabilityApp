const express = require('express');
const router = express.Router();
const Joi = require('joi');

// Mock data for demonstration
const users = [
  {
    id: 'user1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    accessibilityNeeds: ['wheelchair', 'visual'],
    preferences: {
      highContrast: true,
      largeText: false,
      reducedMotion: false
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

// Validation schemas
const userSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  email: Joi.string().email().required(),
  accessibilityNeeds: Joi.array().items(Joi.string()).optional(),
  preferences: Joi.object({
    highContrast: Joi.boolean().optional(),
    largeText: Joi.boolean().optional(),
    reducedMotion: Joi.boolean().optional()
  }).optional()
});

// GET /api/users/profile - Get current user profile
router.get('/profile', (req, res) => {
  try {
    // In real app, get user from JWT token
    const userId = 'user1';
    const user = users.find(u => u.id === userId);

    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found'
      });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch user profile'
    });
  }
});

// PUT /api/users/profile - Update current user profile
router.put('/profile', (req, res) => {
  try {
    const userId = 'user1'; // In real app, get from JWT token
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'User not found'
      });
    }

    const { error, value } = userSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation Error',
        message: error.details[0].message
      });
    }

    const updatedUser = {
      ...users[userIndex],
      ...value,
      updatedAt: new Date().toISOString()
    };

    users[userIndex] = updatedUser;

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to update user profile'
    });
  }
});

// GET /api/users/favorites - Get user's favorite locations
router.get('/favorites', (req, res) => {
  try {
    // Mock favorite locations
    const favorites = [
      {
        id: '1',
        name: 'Downtown Coffee Shop',
        address: '123 Main St, Downtown',
        addedAt: '2024-01-15T10:30:00Z'
      }
    ];

    res.json(favorites);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch favorites'
    });
  }
});

// POST /api/users/favorites - Add location to favorites
router.post('/favorites', (req, res) => {
  try {
    const { locationId } = req.body;

    if (!locationId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'locationId is required'
      });
    }

    // In real app, add to user's favorites in database
    res.status(201).json({
      message: 'Location added to favorites',
      locationId
    });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to add favorite'
    });
  }
});

// DELETE /api/users/favorites/:locationId - Remove location from favorites
router.delete('/favorites/:locationId', (req, res) => {
  try {
    const { locationId } = req.params;

    // In real app, remove from user's favorites in database
    res.status(204).send();
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to remove favorite'
    });
  }
});

module.exports = router;
