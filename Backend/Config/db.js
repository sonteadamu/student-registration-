const mongoose = require('mongoose')
const config = require('./keys')

const connectDB = async() => {
  try {
    await mongoose.connect('mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    console.log("MongoDB Successfully Connected!")
  } catch (error) {
    console.log("MongoDB Connection Failed:", error.message)
    process.exit(1)
  }
}
module.exports = connectDB