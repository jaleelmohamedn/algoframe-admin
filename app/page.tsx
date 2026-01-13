"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import LoginPage from "@/components/login-page"
import AdminLayout from "@/components/admin-layout"

export default function Home() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return isAuthenticated ? <AdminLayout /> : <LoginPage />
}
