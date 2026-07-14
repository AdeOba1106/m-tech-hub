import { createContext, useContext, useState, type ReactNode } from "react"

export type AccountType = "student" | "partner" | "client" | "freelancer"

export interface User {
  id: string
  name: string
  email: string
  phone: string
  accountType: AccountType
  avatar?: string
  bio?: string
  skills?: string[]
  portfolio?: string
}

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

export interface SignupData {
  name: string
  email: string
  phone: string
  accountType: AccountType
  password: string
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800))
    setUser({
      id: "u_001",
      name: "Marvelous Okafor",
      email,
      phone: "+234 800 000 0000",
      accountType: "student",
      bio: "Passionate graphic designer and brand strategist with 2 years of experience.",
      skills: ["Graphic Design", "Brand Identity", "UI/UX", "Adobe Photoshop"],
      portfolio: "https://portfolio.example.com",
    })
  }

  const signup = async (data: SignupData) => {
    await new Promise((r) => setTimeout(r, 1000))
    setUser({
      id: "u_001",
      name: data.name,
      email: data.email,
      phone: data.phone,
      accountType: data.accountType,
    })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}
