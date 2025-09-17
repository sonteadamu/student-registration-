const mongoose = require('mongoose');
const Registration = require('./Models/RegistrationModel');
const Course = require('./Models/CourseModel');

// Connect to MongoDB
mongoose.connect('mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('✅ MongoDB Connected for viewing registrations'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

async function viewRegistrations() {
  try {
    console.log('\n👥 REGISTRATION DATA ANALYSIS\n');
    console.log('=' .repeat(60));

    // Get all registrations with course details
    const registrations = await Registration.find().populate('courseId');
    
    console.log(`📊 Total Registrations: ${registrations.length}\n`);

    if (registrations.length === 0) {
      console.log('   No registrations found in database');
    } else {
      // Display each registration
      registrations.forEach((reg, index) => {
        console.log(`\n${index + 1}. 👤 STUDENT: ${reg.fullName}`);
        console.log('   ' + '─'.repeat(40));
        console.log(`   📱 Phone: ${reg.phone}`);
        console.log(`   👤 Gender: ${reg.gender}`);
        console.log(`   💻 PC Access: ${reg.havePc}`);
        console.log(`   🏠 City: ${reg.CityOfResidence}`);
        console.log(`   📚 Course: ${reg.courseId ? reg.courseId.courseName : 'Course not found'}`);
        console.log(`   💰 Course Price: $${reg.courseId ? reg.courseId.price : 'N/A'}`);
        console.log(`   📅 Registered: ${reg.registrationDate.toLocaleDateString()}`);
        console.log(`   💳 Payment Status: ${reg.paymentStatus}`);
        console.log(`   🆔 Registration ID: ${reg._id}`);
      });

      // Statistics
      console.log('\n\n📈 REGISTRATION STATISTICS');
      console.log('─'.repeat(40));
      
      const maleCount = registrations.filter(r => r.gender === 'Male').length;
      const femaleCount = registrations.filter(r => r.gender === 'Female').length;
      const addisAbabaCount = registrations.filter(r => r.CityOfResidence === 'Addis Ababa').length;
      const outsideAddisCount = registrations.filter(r => r.CityOfResidence === 'Outside Addis Ababa').length;
      const hasPcCount = registrations.filter(r => r.havePc === 'Yes').length;
      const noPcCount = registrations.filter(r => r.havePc === 'No').length;
      const paidCount = registrations.filter(r => r.paymentStatus === 'Paid').length;
      const unpaidCount = registrations.filter(r => r.paymentStatus === 'NotPaid').length;

      console.log(`   👨 Male Students: ${maleCount}`);
      console.log(`   👩 Female Students: ${femaleCount}`);
      console.log(`   🏠 From Addis Ababa: ${addisAbabaCount}`);
      console.log(`   🏘️  From Outside Addis: ${outsideAddisCount}`);
      console.log(`   💻 Has PC/Laptop: ${hasPcCount}`);
      console.log(`   ❌ No PC/Laptop: ${noPcCount}`);
      console.log(`   💳 Paid: ${paidCount}`);
      console.log(`   💳 Unpaid: ${unpaidCount}`);

      // Course popularity
      console.log('\n\n📚 COURSE POPULARITY');
      console.log('─'.repeat(40));
      
      const courseStats = {};
      registrations.forEach(reg => {
        if (reg.courseId) {
          const courseName = reg.courseId.courseName;
          courseStats[courseName] = (courseStats[courseName] || 0) + 1;
        }
      });

      Object.entries(courseStats).forEach(([courseName, count]) => {
        console.log(`   📖 ${courseName}: ${count} student(s)`);
      });

      // Recent registrations
      console.log('\n\n🕒 RECENT REGISTRATIONS (Last 5)');
      console.log('─'.repeat(40));
      
      const recentRegs = registrations
        .sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate))
        .slice(0, 5);

      recentRegs.forEach((reg, index) => {
        console.log(`   ${index + 1}. ${reg.fullName} - ${reg.courseId ? reg.courseId.courseName : 'Unknown Course'} (${reg.registrationDate.toLocaleDateString()})`);
      });

    }

    console.log('\n' + '='.repeat(60));
    console.log('✅ Registration analysis completed!');

  } catch (error) {
    console.error('❌ Error viewing registrations:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the analysis
viewRegistrations();
