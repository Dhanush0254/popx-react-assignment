import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MobileLayout from '../components/MobileLayout/MobileLayout'
import ProfileCard from '../components/ProfileCard/ProfileCard'
import Button from '../components/Button/Button'
import { useUser } from '../context/UserContext'

function Account() {
  const navigate = useNavigate()
  const { user, logout } = useUser()

  // Redirect to welcome if not logged in
  useEffect(() => {
    if (!user) navigate('/', { replace: true })
  }, [user, navigate])

  if (!user) return null

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header */}
        <div style={{
          padding: '18px 25px',
          borderBottom: '1px solid #f0f0f0',
          flexShrink: 0
        }}>
          <h1 style={{ fontSize: 18, fontWeight: 600, color: '#1d1d1f' }}>
            Account Settings
          </h1>
        </div>

        {/* Profile content */}
        <div style={{ padding: '10px 25px', flex: 1, overflowY: 'auto' }}>
          <ProfileCard
            name={user.name}
            email={user.email}
          />

          <p style={{
            fontSize: 14,
            color: '#888',
            lineHeight: 1.7,
            marginTop: 8
          }}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>

          {/* Divider */}
          <div style={{
            height: 1,
            background: '#f0f0f0',
            margin: '24px 0'
          }} />

          {/* User details */}
          {user.phone && (
            <div style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 12, color: '#aaa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Phone</span>
              <p style={{ fontSize: 14, color: '#1d1d1f', marginTop: 4 }}>{user.phone}</p>
            </div>
          )}

          {user.company && (
            <div style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 12, color: '#aaa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Company</span>
              <p style={{ fontSize: 14, color: '#1d1d1f', marginTop: 4 }}>{user.company}</p>
            </div>
          )}

          {user.isAgency && (
            <div style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 12, color: '#aaa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Agency</span>
              <p style={{ fontSize: 14, color: '#1d1d1f', marginTop: 4 }}>{user.isAgency === 'yes' ? 'Yes' : 'No'}</p>
            </div>
          )}
        </div>

        {/* Logout button */}
        <div style={{ padding: '15px 25px', flexShrink: 0 }}>
          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </motion.div>
    </MobileLayout>
  )
}

export default Account
