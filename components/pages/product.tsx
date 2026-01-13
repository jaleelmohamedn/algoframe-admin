"use client"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Trash2, ChevronRight } from "lucide-react"

export default function ProductPage() {
  const { organizations, products, addProduct, deleteProduct } = useData()
  const [name, setName] = useState("")
  const [organizationId, setOrganizationId] = useState("")
  const [open, setOpen] = useState(false)

  const handleAddProduct = () => {
    if (name.trim() && organizationId) {
      addProduct({
        id: Date.now().toString(),
        name,
        organizationId,
      })
      setName("")
      setOrganizationId("")
      setOpen(false)
    }
  }

  const groupedProducts = organizations.map((org) => ({
    organization: org,
    products: products.filter((p) => p.organizationId === org.id),
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground mt-1">Manage products across organizations</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>Create a new product under an organization</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Product Name</label>
                <Input placeholder="Enter product name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Organization</label>
                <Select value={organizationId} onValueChange={setOrganizationId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddProduct} className="w-full" disabled={!organizationId}>
                Create Product
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {groupedProducts.map((group) => (
        <div key={group.organization.id} className="space-y-3">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
            {group.organization.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ml-6">
            {group.products.length > 0 ? (
              group.products.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base">{product.name}</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteProduct(product.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))
            ) : (
              <Card className="col-span-full">
                <CardContent className="flex items-center justify-center py-8 text-muted-foreground text-sm">
                  No products in this organization
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      ))}

      {organizations.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12 text-muted-foreground">
            Create organizations first to add products
          </CardContent>
        </Card>
      )}
    </div>
  )
}
