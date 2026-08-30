/**
 * Seed script to create the initial admin user.
 * 
 * Usage: node src/scripts/seedAdmin.js
 * 
 * Prerequisites: MongoDB must be running and accessible at the MONGODB_URI in .env
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const config = require('../config');
const User = require('../models/User');
const logger = require('../utils/logger');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@livo.app';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123456';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Livo Admin';

async function seedAdmin() {
  try {
    logger.info('Connecting to MongoDB...', { uri: config.mongodb.uri });
    await mongoose.connect(config.mongodb.uri, {
      minPoolSize: config.mongodb.minPoolSize,
      maxPoolSize: config.mongodb.maxPoolSize,
    });
    logger.info('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
    if (existingAdmin) {
      logger.info('Admin user already exists', { email: ADMIN_EMAIL });
      await mongoose.disconnect();
      return;
    }

    // Create admin user — hash password explicitly since field is passwordHash
    const hashedPassword = await User.hashPassword(ADMIN_PASSWORD);
    const adminUser = new User({
      email: ADMIN_EMAIL,
      displayName: ADMIN_NAME,
      passwordHash: hashedPassword,
      isAdmin: true,
      isHost: false,
      isBlocked: false,
    });

    await adminUser.save();
    logger.info('Admin user created successfully', {
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      userId: adminUser._id,
    });

    await mongoose.disconnect();
    logger.info('Disconnected from MongoDB');
  } catch (error) {
    logger.error('Failed to seed admin user', {
      error: error.message,
      stack: error.stack,
    });
    process.exit(1);
  }
}

seedAdmin();