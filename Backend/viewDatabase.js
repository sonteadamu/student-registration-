const mongoose = require('mongoose');
const Course = require('./Models/CourseModel');
const Registration = require('./Models/RegistrationModel');

// Connect to MongoDB
mongoose.connect('mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('✅ MongoDB Connected for viewing'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

async function viewDatabase() {
  try {
    console.log('\n🗄️  DATABASE CONTENTS VIEWER\n');
    console.log('=' .repeat(50));

    // View Courses
    console.log('\n📚 COURSES COLLECTION:');
    console.log('-'.repeat(30));
    const courses = await Course.find();
    
    if (courses.length === 0) {
      console.log('   No courses found in database');
    } else {
      courses.forEach((course, index) => {
        console.log(`\n   ${index + 1}. ${course.courseName}`);
        console.log(`      📅 Duration: ${course.duration}`);
        console.log(`      💰 Price: $${course.price}`);
        console.log(`      🖥️  Mode: ${course.learningMode}`);
        console.log(`      📊 Status: ${course.courseRegistrationStatus}`);
        console.log(`      👥 Spot Limit: ${course.spotLimit}`);
        console.log(`      📅 Start: ${course.startDate.toLocaleDateString()}`);
        console.log(`      📅 End: ${course.endDate.toLocaleDateString()}`);
        console.log(`      🕒 Time: ${course.time}`);
        console.log(`      📅 Days: ${course.dayOfWeek.map(day => {
          const days = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          return days[day];
        }).join(', ')}`);
        console.log(`      🆔 ID: ${course._id}`);
      });
    }

    // View Registrations
    console.log('\n\n📝 REGISTRATIONS COLLECTION:');
    console.log('-'.repeat(30));
    const registrations = await Registration.find().populate('courseId');
    
    if (registrations.length === 0) {
      console.log('   No registrations found in database');
    } else {
      registrations.forEach((reg, index) => {
        console.log(`\n   ${index + 1}. ${reg.fullName}`);
        console.log(`      📧 Phone: ${reg.phone}`);
        console.log(`      👤 Gender: ${reg.gender}`);
        console.log(`      💻 PC Access: ${reg.havePc}`);
        console.log(`      🏠 City: ${reg.CityOfResidence}`);
        console.log(`      📚 Course: ${reg.courseId ? reg.courseId.courseName : 'Course not found'}`);
        console.log(`      📅 Registered: ${reg.registrationDate.toLocaleDateString()}`);
        console.log(`      💳 Payment: ${reg.paymentStatus}`);
        console.log(`      🆔 ID: ${reg._id}`);
      });
    }

    // Database Statistics
    console.log('\n\n📊 DATABASE STATISTICS:');
    console.log('-'.repeat(30));
    
    const totalCourses = await Course.countDocuments();
    const totalRegistrations = await Registration.countDocuments();
    const onlineCourses = await Course.countDocuments({ learningMode: 'Online' });
    const inPersonCourses = await Course.countDocuments({ learningMode: 'InPerson' });
    const paidRegistrations = await Registration.countDocuments({ paymentStatus: 'Paid' });
    const unpaidRegistrations = await Registration.countDocuments({ paymentStatus: 'NotPaid' });

    console.log(`   📚 Total Courses: ${totalCourses}`);
    console.log(`   👤 Total Registrations: ${totalRegistrations}`);
    console.log(`   🖥️  Online Courses: ${onlineCourses}`);
    console.log(`   🏫 In-Person Courses: ${inPersonCourses}`);
    console.log(`   💳 Paid Registrations: ${paidRegistrations}`);
    console.log(`   💳 Unpaid Registrations: ${unpaidRegistrations}`);

    // Recent Activity
    console.log('\n\n🕒 RECENT ACTIVITY:');
    console.log('-'.repeat(30));
    
    const recentRegistrations = await Registration.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('courseId');
    
    recentRegistrations.forEach((reg, index) => {
      console.log(`   ${index + 1}. ${reg.fullName} registered for ${reg.courseId ? reg.courseId.courseName : 'Unknown Course'} on ${reg.createdAt.toLocaleDateString()}`);
    });

    console.log('\n' + '='.repeat(50));
    console.log('✅ Database viewer completed successfully!');

  } catch (error) {
    console.error('❌ Error viewing database:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the viewer
viewDatabase();
