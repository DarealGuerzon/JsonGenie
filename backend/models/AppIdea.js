const mongoose = require('mongoose');

const userRoleSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true,
    trim: true
  },
  permissions: [{
    type: String,
    enum: ['Create', 'Read', 'Update', 'Delete'],
    required: true
  }]
});

const featureSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  options: [{
    type: String,
    required: true
  }]
});

const appIdeaSchema = new mongoose.Schema({
  appName: {
    type: String,
    required: true,
    trim: true
  },
  appType: {
    type: String,
    required: true,
    enum: ['SaaS', 'Mobile App', 'Web App', 'Desktop App', 'Game', 'E-commerce', 'Social Media', 'Other']
  },
  platforms: [{
    type: String,
    enum: ['Web', 'Android', 'iOS', 'Desktop'],
    required: true
  }],
  userRoles: [userRoleSchema],
  features: [featureSchema],
  integrations: {
    thirdParty: [String],
    technical: [String],
    custom: [String]
  },
  monetization: {
    type: String,
    required: true,
    enum: ['Free', 'Advertising', 'Subscription', 'One-time Purchase', 'Commission-based', 'Freemium']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
appIdeaSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('AppIdea', appIdeaSchema);
