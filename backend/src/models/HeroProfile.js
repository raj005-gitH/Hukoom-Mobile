import mongoose from 'mongoose';

const heroProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    services: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => value.length > 0,
        message: 'At least one service is required'
      }
    },
    city: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const HeroProfile = mongoose.model('HeroProfile', heroProfileSchema);

export default HeroProfile;
