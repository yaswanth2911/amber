import {createContext, useState, useEffect} from 'react'

// Create Context
export const AuthContext = createContext()

// Provider Component
const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)

  // 🔥 Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem('user')

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  // 🔐 Login
  const login = userData => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // 📝 Signup (same as login for now)
  const signup = userData => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // 🚪 Logout
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
