import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import MobileLayout from '../components/MobileLayout/MobileLayout'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import { useUser } from '../context/UserContext'

function Register() {
  const navigate = useNavigate()
  const { register } = useUser()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (data) => {
    const errs = {}

    if (!data.name.trim()) errs.name = 'Full name is required'
    if (!data.phone.trim()) {
      errs.phone = 'Phone number is required'
    } else if (!/^[0-9]{10,15}$/.test(data.phone.replace(/[\s\-+()]/g, ''))) {
      errs.phone = 'Enter a valid phone number'
    }
    if (!data.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = 'Enter a valid email address'
    }
    if (!data.password) {
      errs.password = 'Password is required'
    } else if (data.password.length < 6) {
      errs.password = 'Password must be at least 6 characters'
    }

    return errs
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    const updated = { ...form, [field]: value }
    setForm(updated)

    // Live validation after first submit
    if (submitted) {
      const newErrors = validate(updated)
      setErrors(prev => {
        const copy = { ...prev }
        if (newErrors[field]) copy[field] = newErrors[field]
        else delete copy[field]
        return copy
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    const newErrors = validate(form)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    register(form)
    navigate('/account')
  }

  return (
    <MobileLayout>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          padding: '25px',
          height: '100%',
          overflowY: 'auto'
        }}
      >
        <h1 style={{ fontSize: 26, marginBottom: 6, color: '#1d1d1f' }}>
          Create your PopX account
        </h1>
        <p style={{ fontSize: 15, color: '#888', marginBottom: 24, lineHeight: 1.6 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Full Name"
            placeholder="Enter full name"
            value={form.name}
            onChange={handleChange('name')}
            error={errors.name}
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange('phone')}
            error={errors.phone}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
            required
          />

          <Input
            label="Company Name"
            placeholder="Enter company name"
            value={form.company}
            onChange={handleChange('company')}
          />

          {/* Agency radio */}
          <div style={{ marginBottom: 20 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: '#7a2eff',
                display: 'block',
                marginBottom: 10
              }}
            >
              Are you an Agency?<span style={{ color: '#e74c3c', marginLeft: 2 }}>*</span>
            </label>
            <div style={{ display: 'flex', gap: 28 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#1d1d1f', fontWeight: 400, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.isAgency === 'yes'}
                  onChange={() => setForm(prev => ({ ...prev, isAgency: 'yes' }))}
                  style={{ accentColor: '#6c25ff', width: 16, height: 16 }}
                />
                Yes
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#1d1d1f', fontWeight: 400, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.isAgency === 'no'}
                  onChange={() => setForm(prev => ({ ...prev, isAgency: 'no' }))}
                  style={{ accentColor: '#6c25ff', width: 16, height: 16 }}
                />
                No
              </label>
            </div>
          </div>

          <Button type="submit">
            Create Account
          </Button>
        </form>
      </motion.div>
    </MobileLayout>
  )
}

export default Register
