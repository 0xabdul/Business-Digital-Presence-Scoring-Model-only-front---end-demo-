import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/userModel.js';
import Business from './models/businessModel.js';
import DigitalScore from './models/digitalScoreModel.js';
import Notification from './models/notificationModel.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Business.deleteMany();
    await DigitalScore.deleteMany();
    await Notification.deleteMany();

    const createdUsers = await User.create([
      {
        name: 'Administrator',
        email: 'admin@adz4needz.com',
        password: 'Admin@12345',
        role: 'admin',
        isVerified: true
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Business.deleteMany();
    await DigitalScore.deleteMany();
    await Notification.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
