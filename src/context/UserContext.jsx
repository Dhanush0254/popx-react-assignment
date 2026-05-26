import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('popx_user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('popx_user', JSON.stringify(user))
    }
  }, [user])

  const login = (email, password) => {
    const saved = localStorage.getItem('popx_user')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed.email === email) {
        setUser(parsed)
        return true
      }
    }
    // For demo: allow any login, create a basic user
    setUser({ email, name: email.split('@')[0], phone: '' })
    return true
  }

  const register = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('popx_user')
    setUser(null)
  }

  return (
    <UserContext.Provider value={{ user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export default UserContext
