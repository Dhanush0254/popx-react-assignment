import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MobileLayout from '../components/MobileLayout/MobileLayout'
import Button from '../components/Button/Button'

function Welcome() {
  const navigate = useNavigate()

  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          height: '100%',
          padding: '25px'
        }}
      >
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 10, color: '#1d1d1f' }}>
            Welcome to PopX
          </h1>
          <p style={{ fontSize: 15, color: '#888', marginBottom: 32, lineHeight: 1.6 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <Button onClick={() => navigate('/register')}>
            Create Account
          </Button>

          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </motion.div>
    </MobileLayout>
  )
}

export default Welcome
