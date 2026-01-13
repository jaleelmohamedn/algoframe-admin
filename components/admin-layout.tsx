"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/pages/dashboard"
import OrganizationPage from "@/components/pages/organization"
import ProductPage from "@/components/pages/product"
import PlansPage from "@/components/pages/plans"
import FeaturesPage from "@/components/pages/features"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function AdminLayout() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [isMounted, setIsMounted] = useState(false)
  const { logout } = useAuth()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleLogout = () => {
    logout()
  }

  if (!isMounted) return null

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "organization":
        return <OrganizationPage />
      case "product":
        return <ProductPage />
      case "plans":
        return <PlansPage />
      case "features":
        return <FeaturesPage />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-card border-b border-border flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-foreground capitalize">{currentPage.replace("-", " ")}</h1>
          <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </header>
        <main className="flex-1 overflow-auto p-6">{renderPage()}</main>
      </div>
    </div>
  )
}
