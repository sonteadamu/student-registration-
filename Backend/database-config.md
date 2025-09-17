# 🗄️ MongoDB Database Configuration Guide

## 📋 Connection Details

### **MongoDB Atlas Connection String:**
```
mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

### **MongoDB Compass Connection:**
1. Open MongoDB Compass
2. Click "Add new connection"
3. Paste the connection string above
4. Click "Connect"

### **Manual Connection Fields:**
- **Hostname:** `cluster0.cp7o970.mongodb.net`
- **Port:** `27017`
- **Username:** `qemertech`
- **Password:** `securepassword`
- **Authentication Database:** `admin`
- **SSL:** `true`

## 🗂️ Database Collections

### **Courses Collection:**
- **Name:** `courses`
- **Documents:** Course information (name, price, duration, etc.)

### **Registrations Collection:**
- **Name:** `registrations`
- **Documents:** Student registration data

## 🔒 Security Recommendations

### **1. Create .env file:**
Create a file named `.env` in the Backend folder with:
```
MONGO_URI=mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRE=24h
CORS_ORIGIN=http://localhost:5173
```

### **2. Update db.js:**
Change the hardcoded connection to use environment variables:
```javascript
await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://qemertech:securepassword@cluster0.cp7o970.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
```

## 🧪 Testing Commands

### **View Database Contents:**
```bash
cd Backend
node viewDatabase.js
```

### **Run Database Tests:**
```bash
cd Backend
node testDatabase.js
```

### **Add Sample Data:**
```bash
cd Backend
node addSampleCourses.js
```

## 📊 Current Database Status
- ✅ **Connection:** Working
- ✅ **Collections:** 2 (courses, registrations)
- ✅ **Sample Data:** 3 courses, 3 registrations
- ✅ **Validation:** Working
- ✅ **Queries:** Working

## 🔍 What You Can Do in MongoDB Compass:
1. **Browse Collections:** View all courses and registrations
2. **Query Data:** Use the query bar to filter data
3. **Add Documents:** Insert new courses or registrations
4. **Update Documents:** Modify existing data
5. **Delete Documents:** Remove unwanted data
6. **Export Data:** Download collections as JSON/CSV
7. **View Statistics:** See collection metrics

## 🚀 Next Steps:
1. Connect using MongoDB Compass
2. Explore your collections
3. Test queries and aggregations
4. Consider setting up environment variables for security
