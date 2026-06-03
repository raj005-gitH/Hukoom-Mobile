import HeroProfile from '../models/HeroProfile.js';
import User from '../models/User.js';
import asyncHandler from '../middleware/asyncHandler.js';

export const registerHero = asyncHandler(async (req, res) => {
  const { services, city, bio } = req.body;

  if (!Array.isArray(services) || services.length === 0 || !city) {
    const error = new Error('Services and city are required');
    error.statusCode = 400;
    throw error;
  }

  const normalizedServices = services
    .map((service) => String(service).trim())
    .filter(Boolean);

  if (normalizedServices.length === 0) {
    const error = new Error('At least one valid service is required');
    error.statusCode = 400;
    throw error;
  }

  const heroProfile = await HeroProfile.findOneAndUpdate(
    { user: req.user._id },
    {
      user: req.user._id,
      services: normalizedServices,
      city,
      bio,
      isAvailable: true
    },
    { new: true, upsert: true, runValidators: true }
  );

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { role: 'hero' },
    { new: true, runValidators: true }
  ).select('-password');

  res.status(201).json({
    heroProfile,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    }
  });
});

export const getMyHeroProfile = asyncHandler(async (req, res) => {
  const heroProfile = await HeroProfile.findOne({ user: req.user._id }).populate(
    'user',
    'name email phone role'
  );

  if (!heroProfile) {
    const error = new Error('Hero profile not found');
    error.statusCode = 404;
    throw error;
  }

  res.json({ heroProfile });
});
