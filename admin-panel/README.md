# 🎓 Course Registration Admin Panel

A modern, responsive admin panel for managing course registrations, built with React, Vite, and Tailwind CSS.

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: View total courses, registrations, revenue, and pending payments
- **Recent Activity**: See the latest student registrations
- **Quick Actions**: Easy access to common admin tasks
- **Visual Analytics**: Beautiful charts and metrics

### 📚 Course Management
- **Course Overview**: View all courses with detailed information
- **Search & Filter**: Find courses by name, mode, or status
- **Course Details**: See pricing, schedule, enrollment limits
- **CRUD Operations**: Add, edit, and delete courses
- **Status Management**: Track course availability and registration status

### 👥 Student Registrations
- **Registration List**: View all student registrations
- **Advanced Filtering**: Filter by payment status, city, or search terms
- **Student Profiles**: Detailed student information and course details
- **Payment Tracking**: Monitor payment status and revenue
- **Export Functionality**: Download registration data

### 🔐 Authentication
- **Secure Login**: Admin authentication system
- **Session Management**: Persistent login sessions
- **Role-based Access**: Admin-only features

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Your backend server running on port 5000

### Installation

1. **Navigate to the admin panel directory:**
   ```bash
   cd admin-panel
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

### Login Credentials
- **Username:** `admin`
- **Password:** `admin123`

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **UI Components:** Custom components with Framer Motion animations
- **Icons:** React Icons (Feather icons)
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast
- **Routing:** React Router DOM

## 📁 Project Structure

```
admin-panel/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx      # Top navigation bar
│   │   └── Sidebar.jsx     # Side navigation menu
│   ├── contexts/           # React contexts
│   │   └── AuthContext.jsx # Authentication state management
│   ├── pages/              # Main page components
│   │   ├── Dashboard.jsx   # Dashboard overview
│   │   ├── Courses.jsx     # Course management
│   │   ├── Registrations.jsx # Student registrations
│   │   └── Login.jsx       # Login page
│   ├── services/           # API services
│   │   └── api.js         # HTTP client and API endpoints
│   ├── App.jsx            # Main app component
│   └── main.jsx           # App entry point
├── public/                # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

## 🔧 Configuration

### Backend Connection
The admin panel connects to your backend API at `http://localhost:5000`. Make sure your backend server is running and accessible.

### API Endpoints
The admin panel uses these API endpoints:
- `GET /api/course/getcourses` - Fetch all courses
- `GET /api/registration/getregistrations` - Fetch all registrations
- `DELETE /api/registration/deleteregistration/:id` - Delete registration
- `PUT /api/registration/updateregistration/:id` - Update registration

## 🎨 Customization

### Colors
The admin panel uses a custom color scheme defined in `tailwind.config.js`:
- **Primary:** Blue shades for main actions
- **Success:** Green for positive actions
- **Warning:** Yellow for caution states
- **Danger:** Red for destructive actions

### Styling
All styling is done with Tailwind CSS utility classes. You can customize the design by modifying:
- `src/index.css` - Global styles and custom components
- `tailwind.config.js` - Color scheme and theme configuration

## 📱 Responsive Design

The admin panel is fully responsive and works on:
- **Desktop:** Full-featured interface with sidebar navigation
- **Tablet:** Optimized layout with collapsible sidebar
- **Mobile:** Mobile-friendly design with touch interactions

## 🔒 Security Features

- **Authentication Required:** All admin features require login
- **Session Management:** Secure session handling
- **API Protection:** Backend API endpoints should be protected
- **Input Validation:** Client-side and server-side validation

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel:** Connect your GitHub repository
- **Netlify:** Drag and drop the `dist` folder
- **AWS S3:** Upload the built files
- **Custom Server:** Serve the `dist` folder with your web server

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Adding New Features
1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `src/App.jsx`
4. Add API endpoints in `src/services/api.js`

## 📊 Data Flow

1. **Authentication:** User logs in through the login page
2. **Dashboard:** Shows overview statistics and recent activity
3. **Course Management:** View and manage course offerings
4. **Registrations:** Monitor student registrations and payments
5. **Real-time Updates:** Data refreshes automatically

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions:
- Check the backend API documentation
- Review the MongoDB connection settings
- Ensure all dependencies are installed
- Verify the backend server is running

## 📄 License

This project is licensed under the MIT License.

---

**Happy Administering! 🎓**
