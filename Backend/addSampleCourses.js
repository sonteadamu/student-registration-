const mongoose = require('mongoose');
const Course = require('./Models/CourseModel');

// Connect to MongoDB
mongoose.connect('mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB Connected for adding sample courses'))
  .catch(err => console.log('MongoDB Connection Error:', err));

const sampleCourses = [
  {
    courseName: "Web Development Fundamentals",
    duration: "12 weeks",
    description: "Learn the basics of HTML, CSS, and JavaScript to build modern websites.",
    price: 299,
    courseStatus: "Active",
    courseRegistrationStatus: "On Registration",
    learningMode: "Online",
    spotLimit: 50,
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-04-30'),
    dayOfWeek: [1, 3, 5], // Monday, Wednesday, Friday
    time: "18:00:00"
  },
  {
    courseName: "React.js Mastery",
    duration: "8 weeks",
    description: "Master React.js framework for building dynamic user interfaces.",
    price: 399,
    courseStatus: "Active",
    courseRegistrationStatus: "On Registration",
    learningMode: "Online",
    spotLimit: 30,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-04-30'),
    dayOfWeek: [2, 4], // Tuesday, Thursday
    time: "19:00:00"
  },
  {
    courseName: "Node.js Backend Development",
    duration: "10 weeks",
    description: "Build robust backend applications with Node.js and Express.",
    price: 349,
    courseStatus: "Active",
    courseRegistrationStatus: "On Registration",
    learningMode: "InPerson",
    spotLimit: 25,
    startDate: new Date('2024-02-15'),
    endDate: new Date('2024-04-30'),
    dayOfWeek: [1, 4], // Monday, Thursday
    time: "17:00:00"
  }
];

async function addSampleCourses() {
  try {
    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');
    
    // Add sample courses
    const savedCourses = await Course.insertMany(sampleCourses);
    console.log(`Added ${savedCourses.length} sample courses`);
    
    // Display the courses
    const courses = await Course.find();
    console.log('Current courses in database:');
    courses.forEach(course => {
      console.log(`- ${course.courseName} (${course.learningMode}) - $${course.price}`);
    });
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error adding sample courses:', error);
    mongoose.connection.close();
  }
}

addSampleCourses();
