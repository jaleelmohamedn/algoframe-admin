"use client"

import { useState, useMemo } from "react"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plus, Trash2, Edit, Search } from "lucide-react"

export default function OrganizationPage() {
  const { organizations, addOrganization, deleteOrganization, updateOrganization } = useData()

  // --- State ---
  const [openAdd, setOpenAdd] = useState(false)
  const [search, setSearch] = useState("")

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pincode: "",
    pan: "",
    gst: "",
    cin: "",
    address: "",
  })

  const [editingOrg, setEditingOrg] = useState<string | null>(null)
  const [editForm, setEditForm] = useState(form)
  const [openEdit, setOpenEdit] = useState(false)

  const [openDelete, setOpenDelete] = useState(false)
  const [deleteOrgId, setDeleteOrgId] = useState<string | null>(null)
  const [confirmName, setConfirmName] = useState("")

  // --- Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  const handleAddOrganization = () => {
    if (!form.name || !form.phone || !form.pincode) return

    addOrganization({
      id: Date.now().toString(),
      ...form,
    })

    setForm({
      name: "",
      phone: "",
      pincode: "",
      pan: "",
      gst: "",
      cin:"",
      address: "",
    })
    setOpenAdd(false)
  }

  const handleEditOrganization = () => {
    if (!editForm.name || !editForm.pincode || !editForm.phone || !editingOrg) return

    updateOrganization(editingOrg, editForm)
    setEditingOrg(null)
    setEditForm({
      name: "",
      phone: "",
      pincode: "",
      pan: "",
      gst: "",
      cin: "",
      address: "",
    })
    setOpenEdit(false)
  }

  const handleDeleteOrganization = () => {
    const org = organizations.find((o) => o.id === deleteOrgId)
    if (!org) return
    if (org.name !== confirmName) return alert("Organization name does not match")
    deleteOrganization(deleteOrgId)
    setOpenDelete(false)
    setConfirmName("")
    setDeleteOrgId(null)
  }

  // --- Filtered Organizations ---
  const filteredOrganizations = useMemo(() => {
    const q = search.toLowerCase()
    return organizations.filter(
      (org) =>
        org.name?.toLowerCase().includes(q) ||
        org.pincode?.toLowerCase().includes(q)
    )
  }, [search, organizations])

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Organizations</h2>
          <p className="text-muted-foreground">
            Manage organizations in list view
          </p>
        </div>

        {/* ADD ORGANIZATION */}
        <Dialog open={openAdd} onOpenChange={setOpenAdd}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Organization</DialogTitle>
              <DialogDescription>
                Name & Pincode are mandatory
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-3">
              <Input
                name="name"
                placeholder="Organization Name *"
                value={form.name}
                onChange={handleChange}
              />
              <Input
                name="phone"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={handleChange}
              />

              <Input
                name="pincode"
                placeholder="Pincode *"
                value={form.pincode}
                onChange={handleChange}
              />

              <Input
                name="pan"
                placeholder="PAN Number (optional)"
                value={form.pan}
                onChange={handleChange}
              />

              <Input
                name="gst"
                placeholder="GST Number (optional)"
                value={form.gst}
                onChange={handleChange}
              />

              <Input
                name="cin"
                placeholder="CIN Number (optional)"
                value={form.cin}
                onChange={handleChange}
                />

              <Input
                name="address"
                placeholder="Address (optional)"
                value={form.address}
                onChange={handleChange}
              />

              <Button onClick={handleAddOrganization}>
                Create Organization
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button className="gap-2" onClick={() => setOpenAdd(true)}>
          <Plus className="h-4 w-4" />
          Add Organization
        </Button>
      </div>

      {/* SEARCH BAR */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by organization name or pincode"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* LIST VIEW */}
      <div className="border rounded-lg overflow-hidden">

        {/* LIST HEADER */}
        <div className="grid grid-cols-12 bg-muted px-4 py-3 text-sm font-medium">
          <div className="col-span-6">Organization Name</div>
          <div className="col-span-3">PAN Number</div>
          <div className="col-span-2">Pincode</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        {/* LIST ROWS */}
        {filteredOrganizations.length > 0 ? (
          filteredOrganizations.map((org) => (
            <div
              key={org.id}
              className="grid grid-cols-12 items-center px-4 py-3 border-t text-sm hover:bg-muted/50"
            >
              <div className="col-span-6 font-medium">{org.name}</div>
              <div className="col-span-3 text-muted-foreground">{org.pan || "—"}</div>
              <div className="col-span-2 text-muted-foreground">{org.pincode}</div>
              <div className="col-span-1 text-right flex justify-end gap-2">

              {/* EDIT BUTTON */}
              <Button
                variant="ghost"
                size="icon"
                className="text-blue-600 hover:bg-blue-100"
                onClick={() => {
                  setEditingOrg(org.id)
                  setEditForm(org)
                  setOpenEdit(true)
                }}
              >
                <Edit className="h-4 w-4" />
              </Button>

              {/* DELETE BUTTON */}
              <Button
                variant="ghost"
                size="icon"
                className="bg-red-500 hover:bg-red-600 text-white"
                onClick={() => {
                  setDeleteOrgId(org.id)
                  setConfirmName("")
                  setOpenDelete(true)
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            </div>
          ))
        ) : (
          <div className="px-4 py-10 text-center text-muted-foreground">
            No organizations found
          </div>
        )}
      </div>

      {/* --- EDIT DIALOG --- */}
      <Dialog open={openEdit} onOpenChange={setOpenEdit}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Organization</DialogTitle>
            <DialogDescription>
              Name & Pincode are mandatory
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <Input
              name="name"
              placeholder="Organization Name *"
              value={editForm.name}
              onChange={handleEditChange}
            />
            <Input
              name="phone"
              placeholder="Phone Number *"
              value={editForm.phone}
              onChange={handleEditChange}
            />
            <Input
              name="pincode"
              placeholder="Pincode *"
              value={editForm.pincode}
              onChange={handleEditChange}
            />
            <Input
              name="pan"
              placeholder="PAN Number (optional)"
              value={editForm.pan}
              onChange={handleEditChange}
            />
            <Input
              name="gst"
              placeholder="GST Number (optional)"
              value={editForm.gst}
              onChange={handleEditChange}
            />
            <Input
            name="cin"
            placeholder="CIN Number (optional)"
            value={editForm.cin}
            onChange={handleEditChange}
            />
            <Input
              name="address"
              placeholder="Address (optional)"
              value={editForm.address}
              onChange={handleEditChange}
            />
            <Button onClick={handleEditOrganization}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* --- DELETE DIALOG --- */}
      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
  <DialogContent className="max-w-md">
    <DialogHeader>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogDescription>
        To delete <strong>{organizations.find(o => o.id === deleteOrgId)?.name}</strong>,
        type its name below and click Delete.
      </DialogDescription>
    </DialogHeader>

    {/* BODY */}
    <div className="mt-4 space-y-4">
      <Input
        placeholder="Enter organization name"
        value={confirmName}
        onChange={(e) => setConfirmName(e.target.value)}
      />

      {/* DELETE BUTTON — THIS WAS MISSING VISUAL SPACE */}
      <div className="flex justify-end">
        <Button
          className="bg-red-600 hover:bg-red-700 text-white"
          onClick={handleDeleteOrganization}
        >
          Delete
        </Button>
      </div>
    </div>
  </DialogContent>
</Dialog>


    </div>
  )
}
