import React, { useState, useEffect } from 'react';
import { companyColors } from '../theme/companyTheme';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, CheckCircle, XCircle, BookOpen, Mail, Phone, User, Globe, Home, Loader, Plus, Minus } from 'lucide-react';
import { courseService } from '../api/courseService';
import { registrationService } from '../api/registrationService';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [showRegistration, setShowRegistration] = useState(false);
  const [registrationData, setRegistrationData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: 'Male',
    learningMode: 'online',
    placeOfLiving: '',
    hasPC: 'yes'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Time intervals for course scheduling
  const timeIntervals = [
    '09:00 AM - 11:00 AM',
    '11:00 AM - 01:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM'
  ];

  // Predefined day combinations
  const dayCombinations = [
    {
      id: 'monday-wednesday-friday',
      label: 'Monday, Wednesday & Friday',
      days: ['Monday', 'Wednesday', 'Friday']
    },
    {
      id: 'tuesday-thursday-friday',
      label: 'Tuesday, Thursday & Friday',
      days: ['Tuesday', 'Thursday', 'Friday']
    }
  ];

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await courseService.getAllCourses();
        console.log('Courses response:', response); // Debug log
        setCourses(response.course || response.data || response);
        setError(null);
      } catch (err) {
        console.error('Error fetching courses:', err);
        setError('Failed to load courses. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleCourseSelect = (course) => {
    if (selectedCourses.find(c => c._id === course._id)) {
      setSelectedCourses(selectedCourses.filter(c => c._id !== course._id));
    } else {
      setSelectedCourses([...selectedCourses, {
        ...course,
        selectedTime: '',
        selectedDays: []
      }]);
    }
  };

  const handleTimeChange = (courseId, time) => {
    const isTimeConflict = selectedCourses.some(course => 
      course._id !== courseId && course.selectedTime === time
    );
    
    if (isTimeConflict) {
      alert('This time interval is already selected for another course. Please choose a different time.');
      return;
    }
    
    setSelectedCourses(selectedCourses.map(course => 
      course._id === courseId 
        ? { ...course, selectedTime: time }
        : course
    ));
  };

  const handleDaySelection = (courseId, selectedCombination) => {
    setSelectedCourses(selectedCourses.map(course => 
      course._id === courseId 
        ? { 
            ...course, 
            selectedDays: selectedCombination ? selectedCombination.days : []
          }
        : course
    ));
  };

  const handleRegistrationChange = (e) => {
    setRegistrationData({
      ...registrationData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Register for each selected course
      for (const course of selectedCourses) {
        const courseRegistrationData = {
        courseId: course._id,
          fullName: registrationData.name,
          gender: registrationData.gender,
          phone: registrationData.phone,
          havePc: registrationData.hasPC === 'yes' ? 'Yes' : 'No',
          CityOfResidence: registrationData.placeOfLiving === 'Addis Ababa' ? 'Addis Ababa' : 'Outside Addis Ababa'
        };

        console.log('Sending registration data:', courseRegistrationData);
        const response = await registrationService.registerForCourse(courseRegistrationData);
        console.log('Registration response:', response);
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error('Registration failed:', error);
      console.error('Error details:', error.response?.data || error.message);
      alert(`Registration failed: ${error.response?.data?.message || error.message}`);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isSubmitted) {
    return (
      <div style={{
        minHeight: '100vh',
        background: companyColors.brandGradient,
        paddingTop: '5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              padding: '3rem 2rem',
              textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '32rem',
            width: '90%'
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              style={{
              width: '4rem',
              height: '4rem',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              margin: '0 auto 1.5rem',
              boxShadow: '0 20px 25px -5px rgba(16, 185, 129, 0.3)'
            }}
          >
            <CheckCircle size={24} color="white" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{
              fontSize: '2rem',
                fontWeight: 'bold',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              marginBottom: '1rem'
              }}
            >
              Registration Successful!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              style={{
              fontSize: '1rem',
                color: '#6b7280',
              marginBottom: '1.5rem',
              lineHeight: 1.6
              }}
            >
            Thank you for registering! We've sent a confirmation email with your course details.
            </motion.p>

          {/* Course Details Summary */}
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
               style={{
              background: 'rgba(16, 185, 129, 0.1)',
                 borderRadius: '1rem',
                 padding: '1.5rem',
                 marginBottom: '2rem',
                 border: '1px solid rgba(16, 185, 129, 0.2)'
               }}
             >
               <h3 style={{
                 fontSize: '1.125rem',
                 fontWeight: 'bold',
                 color: '#047857',
              marginBottom: '1rem',
              textAlign: 'center'
               }}>
                 Registration Summary
               </h3>
            
            <div style={{ marginBottom: '1rem' }}>
               <div style={{
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center',
                marginBottom: '0.5rem'
               }}>
                <span style={{ color: '#065f46', fontWeight: 500 }}>Student Name:</span>
                <span style={{ color: '#047857', fontWeight: 'bold' }}>{registrationData.name}</span>
               </div>
              
               <div style={{
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <span style={{ color: '#065f46', fontWeight: 500 }}>Courses Registered:</span>
                <span style={{ color: '#047857', fontWeight: 'bold' }}>{selectedCourses.length}</span>
               </div>
              
              <div style={{
                 display: 'flex',
                justifyContent: 'space-between',
                 alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <span style={{ color: '#065f46', fontWeight: 500 }}>Total Amount:</span>
                <span style={{ color: '#047857', fontWeight: 'bold' }}>
                  ${selectedCourses.reduce((sum, course) => sum + course.price, 0)}
                </span>
              </div>
              
                     <div style={{
                       display: 'flex',
                       justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ color: '#065f46', fontWeight: 500 }}>Registration Date:</span>
                <span style={{ color: '#047857', fontWeight: 'bold' }}>
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            {/* Course Details */}
            <div>
                       <h4 style={{
                         fontSize: '1rem',
                         fontWeight: 'bold',
                color: '#047857',
                marginBottom: '0.75rem'
                       }}>
                Course Details:
                       </h4>
              {selectedCourses.map((course, index) => (
                <div key={course._id} style={{
                  background: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: '0.5rem',
                  padding: '0.75rem',
                  marginBottom: '0.5rem',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <div style={{
                         fontWeight: 'bold',
                    color: '#047857',
                    marginBottom: '0.25rem'
                  }}>
                    {course.courseName}
                     </div>
                       <div style={{
                         fontSize: '0.875rem',
                    color: '#065f46'
                  }}>
                    {course.selectedTime && (
                      <div>Time: {course.selectedTime}</div>
                    )}
                     {course.selectedDays && course.selectedDays.length > 0 && (
                      <div>Days: {course.selectedDays.join(', ')}</div>
                    )}
                    <div>Price: ${course.price}</div>
                  </div>
                   </div>
                 ))}
               </div>
             </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
              onClick={() => {
                setIsSubmitted(false);
                setSelectedCourses([]);
                setShowRegistration(false);
                setRegistrationData({
                  name: '',
                  email: '',
                  phone: '',
                gender: 'Male',
                  learningMode: 'online',
                  placeOfLiving: '',
                  hasPC: 'yes'
                });
              }}
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.75rem',
              fontSize: '1rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
              transition: 'all 0.3s ease'
              }}
            >
              Register for More Courses
            </motion.button>
          </motion.div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: companyColors.brandGradient,
      paddingTop: '3rem',
      paddingBottom: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '2rem' }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '1rem'
            }}
          >
            Available Courses
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              fontSize: '1.125rem',
              color: '#e5e7eb',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            Choose from our comprehensive selection of courses designed to advance your skills
          </motion.p>
        </motion.div>

        {/* Course Grid */}
        <div style={{ marginBottom: '3rem' }}>
        {loading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
              minHeight: '300px',
            flexDirection: 'column',
            gap: '1rem'
          }}>
              <Loader size={32} color="white" style={{ animation: 'spin 1s linear infinite' }} />
              <p style={{ color: 'white' }}>Loading courses...</p>
          </div>
        ) : error ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
              minHeight: '300px',
            flexDirection: 'column',
            gap: '1rem',
            textAlign: 'center'
          }}>
              <p style={{ color: 'white' }}>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                  padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                cursor: 'pointer'
              }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem'
          }}>
            {courses.map((course, index) => (
            <motion.div
              key={course._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                background: selectedCourses.find(c => c._id === course._id)
                      ? 'linear-gradient(135deg, rgba(239, 246, 255, 0.95) 0%, rgba(238, 242, 255, 0.95) 100%)'
                      : 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                    borderRadius: '1rem',
                boxShadow: selectedCourses.find(c => c._id === course._id)
                      ? '0 20px 25px -5px rgba(59, 130, 246, 0.25)'
                      : '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                border: selectedCourses.find(c => c._id === course._id)
                  ? '2px solid #3b82f6'
                      : '1px solid rgba(229, 231, 235, 0.5)',
                overflow: 'hidden',
                    transform: selectedCourses.find(c => c._id === course._id) ? 'scale(1.02)' : 'scale(1)'
                  }}
                >
                  <div style={{ padding: '1.5rem' }}>
                                 {/* Header */}
                 <div style={{
                   display: 'flex',
                   justifyContent: 'space-between',
                   alignItems: 'flex-start',
                      marginBottom: '1rem'
                 }}>
                   <div style={{ flex: 1 }}>
                     <h3 style={{
                          fontSize: '1.25rem',
                       fontWeight: 'bold',
                       color: '#111827',
                          marginBottom: '0.5rem'
                     }}>
                       {course.courseName}
                     </h3>
                     <div style={{
                       display: 'inline-flex',
                       alignItems: 'center',
                       gap: '0.5rem',
                          padding: '0.25rem 0.75rem',
                       borderRadius: '9999px',
                       fontSize: '0.75rem',
                       fontWeight: 'bold',
                          background: course.courseRegistrationStatus === 'On Progress' || course.courseRegistrationStatus === 'Ended'
                         ? 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)'
                         : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                       color: 'white'
                     }}>
                          {course.courseRegistrationStatus === 'On Progress' || course.courseRegistrationStatus === 'Ended' ? <XCircle size={12} /> : <CheckCircle size={12} />}
                          <span>{course.courseRegistrationStatus}</span>
                     </div>
                   </div>
                 </div>

                                 {/* Description */}
                 <p style={{
                   color: '#4b5563',
                      marginBottom: '1rem',
                      lineHeight: 1.5,
                      fontSize: '0.875rem'
                 }}>
                   {course.description}
                 </p>

                 {/* Course Details */}
                    <div style={{ marginBottom: '1rem' }}>
                   <div style={{
                     display: 'flex',
                     alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        <Clock size={14} color="#3b82f6" />
                        <span>{course.duration}</span>
                   </div>
                   <div style={{
                     display: 'flex',
                     alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        <Calendar size={14} color="#3b82f6" />
                        <span>{formatDate(course.startDate)} - {formatDate(course.endDate)}</span>
                   </div>
                   <div style={{
                     display: 'flex',
                     alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        <Users size={14} color="#3b82f6" />
                        <span>Spot limit: {course.spotLimit}</span>
                   </div>
                 </div>

                    {/* Price and Select Button */}
                 <div style={{
                   display: 'flex',
                   justifyContent: 'space-between',
                   alignItems: 'center',
                      paddingTop: '1rem',
                   borderTop: '1px solid rgba(229, 231, 235, 0.5)'
                 }}>
                     <span style={{
                        fontSize: '1.5rem',
                       fontWeight: 'bold',
                        background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }}>
                        ${course.price}
                     </span>
                      <button
                        onClick={() => handleCourseSelect(course)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '0.5rem',
                       fontSize: '0.875rem',
                          fontWeight: 600,
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          background: selectedCourses.find(c => c._id === course._id)
                            ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                            : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                          color: 'white',
                     display: 'flex',
                     alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        {selectedCourses.find(c => c._id === course._id) ? (
                          <>
                            <Minus size={14} />
                            Remove
                          </>
                        ) : (
                          <>
                            <Plus size={14} />
                            Select Course
                          </>
                        )}
                      </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}
        </div>

        {/* Registration Section - Always Visible */}
        <AnimatePresence>
                 {selectedCourses.length > 0 && (
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
             style={{
               background: 'rgba(255, 255, 255, 0.95)',
               backdropFilter: 'blur(10px)',
               borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
               padding: '2rem',
               border: '1px solid rgba(229, 231, 235, 0.5)'
             }}
           >
              {/* Section Header */}
             <div style={{
               display: 'flex',
               alignItems: 'center',
               gap: '0.75rem',
                marginBottom: '2rem'
             }}>
               <div style={{
                 width: '3rem',
                 height: '3rem',
                 background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                 borderRadius: '0.75rem',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
               }}>
                  <CheckCircle size={20} color="white" />
               </div>
               <div>
                  <h2 style={{
                   fontSize: '1.5rem',
                   fontWeight: 'bold',
                   color: '#111827',
                   marginBottom: '0.25rem'
                 }}>
                    Course Registration
                  </h2>
                 <p style={{
                   color: '#6b7280',
                   fontSize: '0.875rem'
                  }}>Complete your registration for {selectedCourses.length} selected course{selectedCourses.length > 1 ? 's' : ''}</p>
               </div>
             </div>

              {/* Two Column Layout */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
                alignItems: 'start'
              }}>
                {/* Selected Courses */}
                <div>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: 'bold',
                    color: '#111827',
                    marginBottom: '1rem'
                  }}>
                    Selected Courses
                  </h3>
            
                                                   <div style={{ marginBottom: '1.5rem' }}>
                {selectedCourses.map(course => (
                      <div key={course._id} style={{
                        padding: '1rem',
                        background: 'rgba(249, 250, 251, 0.8)',
                        borderRadius: '0.75rem',
                    border: '1px solid rgba(229, 231, 235, 0.5)',
                        marginBottom: '0.75rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                          marginBottom: '0.75rem'
                    }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{
                          fontWeight: 'bold',
                          color: '#111827',
                              fontSize: '1rem',
                          marginBottom: '0.25rem'
                            }}>{course.courseName}</h4>
                            <span style={{
                          fontSize: '0.875rem',
                          color: '#6b7280'
                            }}>${course.price}</span>
                        </div>
                        <button
                          onClick={() => handleCourseSelect(course)}
                          style={{
                            color: '#ef4444',
                              fontSize: '0.75rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            border: 'none',
                            background: 'none',
                            padding: 0
                          }}
                        >
                            <Minus size={14} />
                        </button>
                    </div>

                    {/* Time Selection */}
                        <div style={{ marginBottom: '0.75rem' }}>
                      <label style={{
                        display: 'block',
                            fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#374151',
                            marginBottom: '0.25rem'
                      }}>
                            Time:
                      </label>
                                             <select
                         value={course.selectedTime || ''}
                            onChange={(e) => handleTimeChange(course._id, e.target.value)}
                         style={{
                           width: '100%',
                              padding: '0.5rem',
                              border: '1px solid #e5e7eb',
                              borderRadius: '0.375rem',
                              fontSize: '0.75rem',
                              backgroundColor: 'white'
                            }}
                          >
                            <option value="">Choose time</option>
                         {timeIntervals.map(time => {
                           const isTimeTaken = selectedCourses.some(c => 
                                c._id !== course._id && c.selectedTime === time
                           );
                           return (
                             <option 
                               key={time} 
                               value={time}
                               disabled={isTimeTaken}
                             >
                                  {time} {isTimeTaken ? '(Taken)' : ''}
                             </option>
                           );
                         })}
                       </select>
                    </div>

                                         {/* Days Selection */}
                        <div>
                       <label style={{
                         display: 'block',
                            fontSize: '0.75rem',
                         fontWeight: 600,
                         color: '#374151',
                            marginBottom: '0.25rem'
                       }}>
                            Days:
                       </label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                         {dayCombinations.map(combination => {
                           const isSelected = course.selectedDays && 
                             course.selectedDays.length === combination.days.length &&
                             combination.days.every(day => course.selectedDays.includes(day));
                           
                           return (
                             <button
                               key={combination.id}
                               type="button"
                                  onClick={() => handleDaySelection(course._id, isSelected ? null : combination)}
                               style={{
                                    padding: '0.5rem 0.75rem',
                                 border: isSelected 
                                      ? '1px solid #3b82f6' 
                                      : '1px solid #e5e7eb',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.75rem',
                                 fontWeight: 500,
                                 backgroundColor: isSelected 
                                   ? 'rgba(59, 130, 246, 0.1)' 
                                   : 'white',
                                 color: isSelected 
                                   ? '#3b82f6' 
                                   : '#6b7280',
                                 cursor: 'pointer',
                                 textAlign: 'left',
                                 width: '100%'
                               }}
                                >
                                  {combination.label}
                             </button>
                           );
                         })}
                       </div>
                     </div>
                  </div>
                ))}
              </div>
            
                  {/* Total */}
                         <div style={{
               borderTop: '1px solid rgba(229, 231, 235, 0.5)',
                    paddingTop: '1rem'
             }}>
               <div style={{
                 display: 'flex',
                 justifyContent: 'space-between',
                 alignItems: 'center'
               }}>
                 <span style={{
                        fontSize: '1.125rem',
                   fontWeight: 'bold',
                   color: '#111827'
                 }}>Total Amount:</span>
                 <span style={{
                        fontSize: '1.5rem',
                   fontWeight: 'bold',
                   background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   backgroundClip: 'text'
                 }}>
                        ${selectedCourses.reduce((sum, course) => sum + course.price, 0)}
                 </span>
                    </div>
               </div>
             </div>
             
                {/* Registration Form */}
                <div>
                  <h3 style={{
                 fontSize: '1.125rem',
                   fontWeight: 'bold',
                    color: '#111827',
                    marginBottom: '1rem'
                  }}>
                    Personal Information
                  </h3>
                  
                                       <form onSubmit={handleSubmit}>
                   <div style={{ marginBottom: '1rem' }}>
                     <label style={{
                       display: 'block',
                       fontSize: '0.875rem',
                       fontWeight: 600,
                       color: '#374151',
                       marginBottom: '0.5rem'
                     }}>
                       Full Name
                     </label>
                     <input
                       type="text"
                       name="name"
                       value={registrationData.name}
                       onChange={handleRegistrationChange}
                       required
                           placeholder="Enter your full name"
                       style={{
                         width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         />
                     <label style={{
                       display: 'block',
                       fontSize: '0.875rem',
                       fontWeight: 600,
                       color: '#374151',
                       marginBottom: '0.5rem'
                     }}>
                       Email Address
                     </label>
                     <input
                       type="email"
                       name="email"
                       value={registrationData.email}
                       onChange={handleRegistrationChange}
                       required
                           placeholder="Enter your email address"
                       style={{
                         width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         />
                     <label style={{
                       display: 'block',
                       fontSize: '0.875rem',
                       fontWeight: 600,
                       color: '#374151',
                       marginBottom: '0.5rem'
                     }}>
                       Phone Number
                     </label>
                     <input
                       type="tel"
                       name="phone"
                       value={registrationData.phone}
                       onChange={handleRegistrationChange}
                       required
                           placeholder="Enter your phone number"
                       style={{
                         width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         />
                     <label style={{
                       display: 'block',
                       fontSize: '0.875rem',
                       fontWeight: 600,
                       color: '#374151',
                       marginBottom: '0.5rem'
                     }}>
                           Gender
                         </label>
                         <select
                           name="gender"
                           value={registrationData.gender}
                           onChange={handleRegistrationChange}
                           required
                           style={{
                             width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         >
                           <option value="Male">Male</option>
                           <option value="Female">Female</option>
                         </select>
                                               <label style={{
                           display: 'block',
                           fontSize: '0.875rem',
                           fontWeight: 600,
                           color: '#374151',
                           marginBottom: '0.5rem'
                         }}>
                       Learning Mode
                     </label>
                     <select
                       name="learningMode"
                       value={registrationData.learningMode}
                       onChange={handleRegistrationChange}
                       required
                       style={{
                         width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         >
                           <option value="online">Online Learning</option>
                           <option value="in-person">In-Person Learning</option>
                     </select>
                      <label style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#374151',
                        marginBottom: '0.5rem'
                      }}>
                           Place of Residence
                      </label>
                      <input
                        type="text"
                        name="placeOfLiving"
                        value={registrationData.placeOfLiving}
                        onChange={handleRegistrationChange}
                        required
                           placeholder="Enter your city and country"
                        style={{
                          width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '0.75rem'
                           }}
                         />
                      <label style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#374151',
                        marginBottom: '0.5rem'
                      }}>
                           PC/Laptop Access
                      </label>
                      <select
                        name="hasPC"
                        value={registrationData.hasPC}
                        onChange={handleRegistrationChange}
                        required
                        style={{
                          width: '100%',
                             padding: '0.75rem',
                             border: '1px solid #e5e7eb',
                             borderRadius: '0.5rem',
                             fontSize: '0.875rem',
                             marginBottom: '1.5rem'
                           }}
                         >
                           <option value="yes">I have access to a PC/Laptop</option>
                           <option value="no">I don't have access to a PC/Laptop</option>
                           <option value="limited">Limited access</option>
                      </select>
                  </div>

                   <button
                     type="submit"
                     style={{
                        width: '100%',
                       background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                       color: 'white',
                       padding: '1rem',
                       borderRadius: '0.75rem',
                       fontWeight: 600,
                        fontSize: '1rem',
                       border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Complete Registration
                   </button>
              </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Courses;
