import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MobileLayout from '../components/MobileLayout/MobileLayout'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import { useUser } from '../context/UserContext'

function Login() {
  const navigate = useNavigate()
  const { login } = useUser()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    login(email, password)
    navigate('/account')
  }

  // Live validation after first submit attempt
  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (submitted) {
      const val = e.target.value
      if (!val.trim()) setErrors(prev => ({ ...prev, email: 'Email is required' }))
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) setErrors(prev => ({ ...prev, email: 'Enter a valid email address' }))
      else setErrors(prev => { const { email, ...rest } = prev; return rest })
    }
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    if (submitted) {
      if (!e.target.value) setErrors(prev => ({ ...prev, password: 'Password is required' }))
      else setErrors(prev => { const { password, ...rest } = prev; return rest })
    }
  }

  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ padding: '25px', height: '100%' }}
      >
        <h1 style={{ fontSize: 26, marginBottom: 8, color: '#1d1d1f' }}>
          Signin to your PopX account
        </h1>
        <p style={{ fontSize: 15, color: '#888', marginBottom: 30, lineHeight: 1.6 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={handleEmailChange}
            error={errors.email}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={handlePasswordChange}
            error={errors.password}
            required
          />

          <div style={{ marginTop: 10 }}>
            <Button type="submit">Login</Button>
          </div>
        </form>
      </motion.div>
    </MobileLayout>
  )
}

export default Login
