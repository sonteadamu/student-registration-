import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FiUsers, 
  FiBookOpen, 
  FiDollarSign, 
  FiTrendingUp,
  FiCalendar,
  FiCheckCircle,
  FiClock
} from 'react-icons/fi'
import { courseAPI, registrationAPI } from '../services/api'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalRegistrations: 0,
    totalRevenue: 0,
    activeRegistrations: 0
  })
  const [recentRegistrations, setRecentRegistrations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch courses and registrations
      const [coursesResponse, registrationsResponse] = await Promise.all([
        courseAPI.getAll(),
        registrationAPI.getAll()
      ])

      const courses = coursesResponse.data?.course || coursesResponse.data || []
      const registrations = registrationsResponse.data || []

      // Calculate statistics
      const totalRevenue = registrations.reduce((sum, reg) => {
        const course = courses.find(c => c._id === reg.courseId)
        return sum + (course?.price || 0)
      }, 0)

      const activeRegistrations = registrations.filter(reg => 
        reg.paymentStatus === 'NotPaid'
      ).length

      setStats({
        totalCourses: courses.length,
        totalRegistrations: registrations.length,
        totalRevenue,
        activeRegistrations
      })

      // Get recent registrations (last 5)
      const recent = registrations
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(reg => {
          const course = courses.find(c => c._id === reg.courseId)
          return {
            ...reg,
            courseName: course?.courseName || 'Unknown Course'
          }
        })

      setRecentRegistrations(recent)

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 card-hover"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className="text-sm text-green-600 mt-1 flex items-center">
              <FiTrendingUp className="w-4 h-4 mr-1" />
              {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  )

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Overview of your course registration system
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Courses"
          value={stats.totalCourses}
          icon={FiBookOpen}
          color="bg-primary-500"
          change="+2 this month"
        />
        <StatCard
          title="Total Registrations"
          value={stats.totalRegistrations}
          icon={FiUsers}
          color="bg-success-500"
          change="+5 this week"
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon={FiDollarSign}
          color="bg-warning-500"
          change="+12% this month"
        />
        <StatCard
          title="Pending Payments"
          value={stats.activeRegistrations}
          icon={FiClock}
          color="bg-danger-500"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Registrations */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Registrations</h2>
          </div>
          <div className="p-6">
            {recentRegistrations.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent registrations</p>
            ) : (
              <div className="space-y-4">
                {recentRegistrations.map((registration, index) => (
                  <div key={registration._id || index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-medium text-sm">
                          {registration.fullName?.charAt(0) || 'S'}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {registration.fullName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {registration.courseName}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {new Date(registration.createdAt).toLocaleDateString()}
                      </p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        registration.paymentStatus === 'Paid' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {registration.paymentStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <FiBookOpen className="w-5 h-5 text-primary-600" />
                  <span className="text-sm font-medium text-gray-900">Add New Course</span>
                </div>
                <FiTrendingUp className="w-4 h-4 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <FiUsers className="w-5 h-5 text-success-600" />
                  <span className="text-sm font-medium text-gray-900">View All Registrations</span>
                </div>
                <FiTrendingUp className="w-4 h-4 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <FiDollarSign className="w-5 h-5 text-warning-600" />
                  <span className="text-sm font-medium text-gray-900">Payment Reports</span>
                </div>
                <FiTrendingUp className="w-4 h-4 text-gray-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <FiCalendar className="w-5 h-5 text-danger-600" />
                  <span className="text-sm font-medium text-gray-900">Schedule Management</span>
                </div>
                <FiTrendingUp className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
