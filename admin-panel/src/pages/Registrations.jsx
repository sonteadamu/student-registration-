import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FiSearch, 
  FiFilter, 
  FiEye, 
  FiEdit, 
  FiTrash2,
  FiDownload,
  FiMail,
  FiPhone
} from 'react-icons/fi'
import { registrationAPI, courseAPI } from '../services/api'
import toast from 'react-hot-toast'

const Registrations = () => {
  const [registrations, setRegistrations] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCity, setFilterCity] = useState('all')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [registrationsResponse, coursesResponse] = await Promise.all([
        registrationAPI.getAll(),
        courseAPI.getAll()
      ])

      const registrationsData = registrationsResponse.data || []
      const coursesData = coursesResponse.data?.course || coursesResponse.data || []

      // Combine registration data with course information
      const enrichedRegistrations = registrationsData.map(reg => {
        const course = coursesData.find(c => c._id === reg.courseId)
        return {
          ...reg,
          courseName: course?.courseName || 'Unknown Course',
          coursePrice: course?.price || 0
        }
      })

      setRegistrations(enrichedRegistrations)
      setCourses(coursesData)
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load registrations')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (registrationId) => {
    if (window.confirm('Are you sure you want to delete this registration?')) {
      try {
        await registrationAPI.delete(registrationId)
        toast.success('Registration deleted successfully')
        fetchData()
      } catch (error) {
        console.error('Error deleting registration:', error)
        toast.error('Failed to delete registration')
      }
    }
  }

  const filteredRegistrations = registrations.filter(registration => {
    const matchesSearch = registration.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         registration.phone?.includes(searchTerm) ||
                         registration.courseName?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || registration.paymentStatus === filterStatus
    const matchesCity = filterCity === 'all' || registration.CityOfResidence === filterCity
    return matchesSearch && matchesStatus && matchesCity
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800'
      case 'NotPaid':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getGenderColor = (gender) => {
    switch (gender) {
      case 'Male':
        return 'bg-blue-100 text-blue-800'
      case 'Female':
        return 'bg-pink-100 text-pink-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-lg p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Registrations</h1>
          <p className="text-gray-600 mt-2">
            Manage and track student course registrations
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <FiDownload className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <FiMail className="w-4 h-4" />
            <span>Send Email</span>
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name, phone, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Payment Status Filter */}
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="Paid">Paid</option>
              <option value="NotPaid">Not Paid</option>
            </select>
          </div>

          {/* City Filter */}
          <div>
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Cities</option>
              <option value="Addis Ababa">Addis Ababa</option>
              <option value="Outside Addis Ababa">Outside Addis Ababa</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Registrations</p>
              <p className="text-2xl font-bold text-gray-900">{registrations.length}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-full">
              <FiEye className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Paid</p>
              <p className="text-2xl font-bold text-green-600">
                {registrations.filter(r => r.paymentStatus === 'Paid').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FiEye className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payment</p>
              <p className="text-2xl font-bold text-yellow-600">
                {registrations.filter(r => r.paymentStatus === 'NotPaid').length}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <FiEye className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                ${registrations.reduce((sum, r) => sum + (r.coursePrice || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FiEye className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Registrations Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Student</th>
                <th className="table-header">Course</th>
                <th className="table-header">Contact</th>
                <th className="table-header">Location</th>
                <th className="table-header">Payment</th>
                <th className="table-header">Registered</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRegistrations.map((registration) => (
                <motion.tr
                  key={registration._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="table-row-hover"
                >
                  <td className="table-cell">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-primary-600 font-medium text-sm">
                          {registration.fullName?.charAt(0) || 'S'}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {registration.fullName}
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getGenderColor(registration.gender)}`}>
                          {registration.gender}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {registration.courseName}
                      </p>
                      <p className="text-sm text-gray-500">
                        ${registration.coursePrice}
                      </p>
                    </div>
                  </td>
                  <td className="table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-gray-900">
                        <FiPhone className="w-4 h-4 mr-2 text-gray-400" />
                        {registration.phone}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FiMail className="w-4 h-4 mr-2 text-gray-400" />
                        PC: {registration.havePc}
                      </div>
                    </div>
                  </td>
                  <td className="table-cell">
                    <span className="text-sm text-gray-900">
                      {registration.CityOfResidence}
                    </span>
                  </td>
                  <td className="table-cell">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(registration.paymentStatus)}`}>
                      {registration.paymentStatus}
                    </span>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm text-gray-900">
                      {new Date(registration.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(registration.createdAt).toLocaleTimeString()}
                    </p>
                  </td>
                  <td className="table-cell">
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-primary-600 transition-colors">
                        <FiEye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-warning-600 transition-colors">
                        <FiEdit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(registration._id)}
                        className="p-1 text-gray-400 hover:text-danger-600 transition-colors"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredRegistrations.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiEye className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No registrations found</h3>
            <p className="text-gray-500">
              {searchTerm || filterStatus !== 'all' || filterCity !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'No students have registered for courses yet'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Registrations
