const express = require('express')
const router = express.Router()
const { RegisterForCourse, GetRegistrations, GetRegistrationById, UpdateRegistration, DeleteRegistration, GetRegistrationsByCourse } = require('../Controllers/RegistrationController')

// Registration routes
router.post('/registerforcourse', RegisterForCourse)
router.get('/getregistrations', GetRegistrations)
router.get('/getregistration/:id', GetRegistrationById)
router.put('/updateregistration/:id', UpdateRegistration)
router.delete('/deleteregistration/:id', DeleteRegistration)
router.get('/getregistrationsbycourse/:courseId', GetRegistrationsByCourse)

module.exports = router 