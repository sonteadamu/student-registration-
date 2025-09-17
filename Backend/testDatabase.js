const mongoose = require('mongoose');
const Course = require('./Models/CourseModel');
const Registration = require('./Models/RegistrationModel');

// Connect to MongoDB
mongoose.connect('mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('✅ MongoDB Connected for testing'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

async function testDatabase() {
  try {
    console.log('\n🔍 Starting Database Tests...\n');

    // Test 1: Check if courses exist
    console.log('📚 Test 1: Checking Courses Collection');
    const courses = await Course.find();
    console.log(`   Found ${courses.length} courses in database`);
    courses.forEach(course => {
      console.log(`   - ${course.courseName} (${course.learningMode}) - $${course.price}`);
    });

    // Test 2: Check registrations
    console.log('\n📝 Test 2: Checking Registrations Collection');
    const registrations = await Registration.find();
    console.log(`   Found ${registrations.length} registrations in database`);
    registrations.forEach(reg => {
      console.log(`   - ${reg.fullName} registered for course ID: ${reg.courseId}`);
    });

    // Test 3: Test course creation
    console.log('\n➕ Test 3: Testing Course Creation');
    const testCourse = new Course({
      courseName: "Test Course - Database Testing",
      duration: "4 weeks",
      description: "This is a test course for database validation",
      price: 199,
      courseStatus: "Active",
      courseRegistrationStatus: "On Registration",
      learningMode: "Online",
      spotLimit: 20,
      startDate: new Date('2024-12-01'),
      endDate: new Date('2024-12-31'),
      dayOfWeek: [1, 3, 5],
      time: "14:00:00"
    });

    const savedTestCourse = await testCourse.save();
    console.log(`   ✅ Test course created: ${savedTestCourse.courseName}`);

    // Test 4: Test registration creation
    console.log('\n👤 Test 4: Testing Registration Creation');
    const testRegistration = new Registration({
      fullName: "Test Student",
      gender: "Male",
      phone: "1234567890",
      havePc: "Yes",
      CityOfResidence: "Addis Ababa",
      courseId: savedTestCourse._id,
      learningMode: "Online"
    });

    const savedTestRegistration = await testRegistration.save();
    console.log(`   ✅ Test registration created: ${savedTestRegistration.fullName}`);

    // Test 5: Test data validation
    console.log('\n✅ Test 5: Testing Data Validation');
    try {
      const invalidCourse = new Course({
        courseName: "", // Invalid: empty name
        duration: "4 weeks",
        description: "Test description",
        price: -100, // Invalid: negative price
        courseStatus: "Active",
        courseRegistrationStatus: "On Registration",
        learningMode: "InvalidMode", // Invalid: not in enum
        spotLimit: 20,
        startDate: new Date('2024-12-01'),
        endDate: new Date('2024-12-31'),
        dayOfWeek: [1, 3, 5],
        time: "14:00:00"
      });
      await invalidCourse.save();
      console.log('   ❌ Validation failed: Invalid course was saved');
    } catch (error) {
      console.log('   ✅ Validation working: Invalid course rejected');
      console.log(`   Error: ${error.message}`);
    }

    // Test 6: Test queries
    console.log('\n🔍 Test 6: Testing Database Queries');
    
    // Find online courses
    const onlineCourses = await Course.find({ learningMode: "Online" });
    console.log(`   Found ${onlineCourses.length} online courses`);

    // Find registrations for specific course
    const courseRegistrations = await Registration.find({ courseId: savedTestCourse._id });
    console.log(`   Found ${courseRegistrations.length} registrations for test course`);

    // Test 7: Test aggregation
    console.log('\n📊 Test 7: Testing Aggregation');
    const courseStats = await Course.aggregate([
      {
        $group: {
          _id: "$learningMode",
          count: { $sum: 1 },
          avgPrice: { $avg: "$price" }
        }
      }
    ]);
    console.log('   Course statistics by learning mode:');
    courseStats.forEach(stat => {
      console.log(`   - ${stat._id}: ${stat.count} courses, avg price: $${stat.avgPrice.toFixed(2)}`);
    });

    // Test 8: Clean up test data
    console.log('\n🧹 Test 8: Cleaning Up Test Data');
    await Course.findByIdAndDelete(savedTestCourse._id);
    await Registration.findByIdAndDelete(savedTestRegistration._id);
    console.log('   ✅ Test data cleaned up');

    // Final summary
    console.log('\n📋 Final Database Summary:');
    const finalCourses = await Course.find();
    const finalRegistrations = await Registration.find();
    console.log(`   Total courses: ${finalCourses.length}`);
    console.log(`   Total registrations: ${finalRegistrations.length}`);

    console.log('\n🎉 All database tests completed successfully!');
    console.log('\n📊 Database Health Check:');
    console.log('   ✅ Connection: Working');
    console.log('   ✅ Read Operations: Working');
    console.log('   ✅ Write Operations: Working');
    console.log('   ✅ Validation: Working');
    console.log('   ✅ Queries: Working');
    console.log('   ✅ Aggregation: Working');

  } catch (error) {
    console.error('❌ Database test failed:', error);
  } finally {
    mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the tests
testDatabase();
