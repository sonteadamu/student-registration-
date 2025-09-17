import React, { useState } from 'react'
import toast from 'react-hot-toast'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        toast.success('Login successful!')
        setIsLoggedIn(true)
      } else {
        toast.error('Invalid credentials')
        setCredentials({ ...credentials, password: '' })
      }
      setLoading(false)
    }, 1000)
  }

  if (isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', padding: '24px' }}>
            <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '24px' }}>Admin Dashboard</h1>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div style={{ backgroundColor: '#eff6ff', padding: '24px', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e3a8a' }}>Total Courses</h3>
                <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#2563eb' }}>3</p>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', padding: '24px', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#166534' }}>Total Registrations</h3>
                <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#16a34a' }}>3</p>
              </div>
              <div style={{ backgroundColor: '#faf5ff', padding: '24px', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#7c3aed' }}>Revenue</h3>
                <p style={{ fontSize: '30px', fontWeight: 'bold', color: '#9333ea' }}>$1,500</p>
              </div>
            </div>

            <div style={{ backgroundColor: '#f9fafb', padding: '24px', borderRadius: '8px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>Recent Activity</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '4px' }}>
                  <span>New registration for Web Development</span>
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>2 hours ago</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '4px' }}>
                  <span>New registration for Data Science</span>
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>4 hours ago</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'white', borderRadius: '4px' }}>
                  <span>New registration for Mobile Development</span>
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>1 day ago</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsLoggedIn(false)}
              style={{ marginTop: '24px', backgroundColor: '#dc2626', color: 'white', padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '16px' 
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', 
        padding: '32px', 
        maxWidth: '400px', 
        width: '100%' 
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
            Admin Panel
          </h1>
          <p style={{ color: '#6b7280' }}>
            Sign in to manage your course registration system
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
              Username
            </label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #d1d5db', 
                borderRadius: '8px', 
                outline: 'none',
                boxSizing: 'border-box'
              }}
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #d1d5db', 
                borderRadius: '8px', 
                outline: 'none',
                boxSizing: 'border-box'
              }}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              borderRadius: '8px', 
              fontWeight: '500', 
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              backgroundColor: loading ? '#d1d5db' : '#2563eb',
              color: loading ? '#6b7280' : 'white'
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>Demo Credentials:</h3>
          <p style={{ fontSize: '14px', color: '#6b7280' }}>
            <strong>Username:</strong> admin<br />
            <strong>Password:</strong> admin123
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
