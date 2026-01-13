"use client"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Building2, Package, CheckSquare, Star } from "lucide-react"

export default function Dashboard() {
  const { organizations, products, plans, features } = useData()
  const [timeFilter, setTimeFilter] = useState("monthly")

  // Generate mock data based on filter
  const generateChartData = () => {
    if (timeFilter === "daily") {
      return [
        { name: "Mon", products: 45, organizations: 12 },
        { name: "Tue", products: 52, organizations: 15 },
        { name: "Wed", products: 48, organizations: 13 },
        { name: "Thu", products: 61, organizations: 18 },
        { name: "Fri", products: 55, organizations: 16 },
      ]
    } else if (timeFilter === "monthly") {
      return [
        { name: "Jan", products: 120, organizations: 28 },
        { name: "Feb", products: 145, organizations: 35 },
        { name: "Mar", products: 165, organizations: 42 },
        { name: "Apr", products: 188, organizations: 48 },
        { name: "May", products: 210, organizations: 55 },
        { name: "Jun", products: 235, organizations: 62 },
      ]
    } else {
      return [
        { name: "2021", products: 450, organizations: 95 },
        { name: "2022", products: 620, organizations: 135 },
        { name: "2023", products: 890, organizations: 195 },
        { name: "2024", products: 1120, organizations: 260 },
        { name: "2025", products: 1450, organizations: 335 },
      ]
    }
  }

  const chartData = generateChartData()

  const stats = [
    {
      label: "Organizations",
      value: organizations.length,
      icon: Building2,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Products",
      value: products.length,
      icon: Package,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Plans",
      value: plans.length,
      icon: CheckSquare,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Features",
      value: features.length,
      icon: Star,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Products Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Products Overview</CardTitle>
            <CardDescription>Number of products created over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: "var(--color-card)", border: "var(--color-border)" }} />
                <Bar dataKey="products" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Organizations Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Organizations Growth</CardTitle>
            <CardDescription>Number of organizations created over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: "var(--color-card)", border: "var(--color-border)" }} />
                <Line type="monotone" dataKey="organizations" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Time Filter */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Chart Timeframe</CardTitle>
            <CardDescription>Select the timeframe for data visualization</CardDescription>
          </div>
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
      </Card>
    </div>
  )
}
