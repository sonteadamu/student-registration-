const jwt = require('jsonwebtoken')
const axios = require('axios')
const Registration = require('../Models/RegistrationModel')
const Course = require('../Models/CourseModel')
const { redisClient } = require('../Middlewares/caching')
const { register } = require('module')

// Register for a course
const RegisterForCourse = async (req, res) => {
  try {
    const { fullName, gender, phone, havePc, CityOfResidence, courseId } = req.body

    // Validate required fields
    if (!fullName || !gender || !phone || !havePc || !CityOfResidence || !courseId) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    // Check if course exists
    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      })
    }

    // Create registration
    const registration = new Registration({
      fullName,
      gender,
      phone,
      havePc,
      CityOfResidence,
      courseId,
      learningMode: course.learningMode,
      paymentStatus: 'NotPaid'
    })

    await registration.save()

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: registration
    })

  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    })
  }
}

// Get all registrations
const GetRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('courseId')
    
    res.status(200).json({
      success: true,
      data: registrations
    })
  } catch (error) {
    console.error('Get registrations error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registrations',
      error: error.message
    })
  }
}

// Get registration by ID
const GetRegistrationById = async (req, res) => {
  try {
    const { id } = req.params
    const registration = await Registration.findById(id).populate('courseId')
    
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      })
    }

    res.status(200).json({
      success: true,
      data: registration
    })
  } catch (error) {
    console.error('Get registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registration',
      error: error.message
    })
  }
}

// Update registration
const UpdateRegistration = async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body

    const registration = await Registration.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('courseId')

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Registration updated successfully',
      data: registration
    })
  } catch (error) {
    console.error('Update registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update registration',
      error: error.message
    })
  }
}

// Delete registration
const DeleteRegistration = async (req, res) => {
  try {
    const { id } = req.params
    const registration = await Registration.findByIdAndDelete(id)

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Registration deleted successfully'
    })
  } catch (error) {
    console.error('Delete registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete registration',
      error: error.message
    })
  }
}

// Get registrations by course
const GetRegistrationsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params
    const registrations = await Registration.find({ courseId }).populate('courseId')
    
    res.status(200).json({
      success: true,
      data: registrations
    })
  } catch (error) {
    console.error('Get registrations by course error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch registrations',
      error: error.message
    })
  }
}

module.exports = {
  RegisterForCourse,
  GetRegistrations,
  GetRegistrationById,
  UpdateRegistration,
  DeleteRegistration,
  GetRegistrationsByCourse
}

