import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type User = {
  name: string
  email: string
  city?: string
  bio?: string
  avatar?: string
}

type AuthCtx = {
  user: User | null
  login: (email: string, name: string) => void
  logout: () => void
  updateProfile: (data: Partial<User>) => void
}

const AuthContext = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem('user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  const login = (email: string, name: string) => {
    setUser({ name: name || email.split('@')[0], email })
  }

  const logout = () => setUser(null)

  const updateProfile = (data: Partial<User>) => {
  setUser((prev) => {
    if (!prev) return prev
    const next = { ...prev, ...data }
    localStorage.setItem('user', JSON.stringify(next))
    return next
  })
}

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}