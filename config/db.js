const mongoose = require('mongoose');
const Course = require('../models/Course');

const connectDB = async () => {
  if (!process.env.DATABASE) {
    throw new Error('DATABASE environment variable is missing');
  }

  await mongoose.connect(process.env.DATABASE);
  console.log('Database connection established');

  // Auto-seed initial courses if collection is empty
  try {
    const count = await Course.countDocuments();
    if (count === 0) {
      const dummyCourses = [
        { title: "Python Programming", price: 7999, instructor: "Jane Instructor" },
        { title: "C++ Development", price: 3999, instructor: "Jane Instructor" },
        { title: "Java Masterclass", price: 4999, instructor: "Jane Instructor" },
        { title: "Node.js Essentials", price: 5999, instructor: "Jane Instructor" }
      ];
      await Course.insertMany(dummyCourses);
      console.log('Database seeded with initial courses: Python, C++, Java, Node.js');
    }
  } catch (seedError) {
    console.error('Failed to seed initial courses:', seedError.message);
  }
};

module.exports = connectDB;

