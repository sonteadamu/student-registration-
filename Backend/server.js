const express = require('express')
const helmet = require('helmet')
const compression = require('compression') 
const cors = require('cors')
const connectDB = require('./Config/db')
require("dotenv").config()

const app = express()

app.use(helmet())
app.use(compression())

app.use(express.json())
app.use(express.json({extended: false}))
app.use(cors())

const PORT = process.env.PORT || 5000

connectDB()

app.use('/user', require('./Routers/AdminRouter'))
app.use('/package', require('./Routers/PackageRouter'))
app.use('/course', require('./Routers/CourseRouter'))
app.use('/registration', require('./Routers/RegistrationRouter'))
// app.use('/payment', require('./Routers/PaymentRouter'))
 
app.listen(PORT, console.log(`Running on port ${PORT}`))