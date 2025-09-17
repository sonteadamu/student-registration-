require("dotenv").config()

module.exports = {
  // MongoDB Configuration
  mongoURI: process.env.MONGO_URI,
  
  // Server Configuration
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // JWT Configuration
  jwtSecret: process.env.JWT_SECRET || 'fallback_jwt_secret',
  jwtExpire: process.env.JWT_EXPIRE || '24h',
  
  // CORS Configuration
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}