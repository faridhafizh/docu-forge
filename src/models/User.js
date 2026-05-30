const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  apiKey: {
    type: String,
    required: true,
    unique: true,
  },
  stripeCustomerId: {
    type: String,
  },
  subscriptionPlan: {
    type: String,
    enum: ['free', 'pro'],
    default: 'free',
  },
  apiUsageCount: {
    type: Number,
    default: 0,
  },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
