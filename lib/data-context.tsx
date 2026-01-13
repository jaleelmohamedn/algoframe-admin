"use client"

import { createContext, useState, useContext, type ReactNode, useEffect } from "react"

export interface Organization {
  id: string
  name: string
  phone: string
  pincode: string
  pan?: string
  gst?: string
  cin?: string
  address?: string
}


export interface Product {
  id: string
  name: string
  organizationId: string
}

export interface Plan {
  id: string
  name: string
  price: string
}

export interface Feature {
  id: string
  name: string
  description: string
}

interface DataContextType {
  organizations: Organization[]
  products: Product[]
  plans: Plan[]
  features: Feature[]
  addOrganization: (org: Organization) => void
  deleteOrganization: (id: string) => void
  updateOrganization: (id: string, data: Organization) => void
  addProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  addPlan: (plan: Plan) => void
  deletePlan: (id: string) => void
  addFeature: (feature: Feature) => void
  deleteFeature: (id: string) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [organizations, setOrganizations] = useState<Organization[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [plans, setPlans] = useState<Plan[]>([])
  const [features, setFeatures] = useState<Feature[]>([])

  // Load from localStorage on mount
  useEffect(() => {
    const savedOrgs = localStorage.getItem("organizations")
    const savedProducts = localStorage.getItem("products")
    const savedPlans = localStorage.getItem("plans")
    const savedFeatures = localStorage.getItem("features")

    if (savedOrgs) setOrganizations(JSON.parse(savedOrgs))
    if (savedProducts) setProducts(JSON.parse(savedProducts))
    if (savedPlans) setPlans(JSON.parse(savedPlans))
    if (savedFeatures) setFeatures(JSON.parse(savedFeatures))
  }, [])

  const addOrganization = (org: Organization) => {
    const newOrgs = [...organizations, org]
    setOrganizations(newOrgs)
    localStorage.setItem("organizations", JSON.stringify(newOrgs))
  }

  const deleteOrganization = (id: string) => {
    const newOrgs = organizations.filter((org) => org.id !== id)
    setOrganizations(newOrgs)
    localStorage.setItem("organizations", JSON.stringify(newOrgs))
  }

  const updateOrganization = (id: string, data: Organization) => {
  const updatedOrgs = organizations.map((org) =>
    org.id === id ? { ...org, ...data } : org
  )

  setOrganizations(updatedOrgs)
  localStorage.setItem("organizations", JSON.stringify(updatedOrgs))
}


  const addProduct = (product: Product) => {
    const newProducts = [...products, product]
    setProducts(newProducts)
    localStorage.setItem("products", JSON.stringify(newProducts))
  }

  const deleteProduct = (id: string) => {
    const newProducts = products.filter((p) => p.id !== id)
    setProducts(newProducts)
    localStorage.setItem("products", JSON.stringify(newProducts))
  }

  const addPlan = (plan: Plan) => {
    const newPlans = [...plans, plan]
    setPlans(newPlans)
    localStorage.setItem("plans", JSON.stringify(newPlans))
  }

  const deletePlan = (id: string) => {
    const newPlans = plans.filter((p) => p.id !== id)
    setPlans(newPlans)
    localStorage.setItem("plans", JSON.stringify(newPlans))
  }

  const addFeature = (feature: Feature) => {
    const newFeatures = [...features, feature]
    setFeatures(newFeatures)
    localStorage.setItem("features", JSON.stringify(newFeatures))
  }

  const deleteFeature = (id: string) => {
    const newFeatures = features.filter((f) => f.id !== id)
    setFeatures(newFeatures)
    localStorage.setItem("features", JSON.stringify(newFeatures))
  }

  return (
    <DataContext.Provider
  value={{
    organizations,
    products,
    plans,
    features,
    addOrganization,
    deleteOrganization,
    updateOrganization, // 👈 ADD THIS
    addProduct,
    deleteProduct,
    addPlan,
    deletePlan,
    addFeature,
    deleteFeature,
  }}
>

      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within DataProvider")
  }
  return context
}
