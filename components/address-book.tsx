"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, MapPin, Edit, Trash2, Home, Building } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Address {
  id: string
  label: string
  name: string
  address: string
  city: string
  zipCode: string
  phone: string
  isDefault: boolean
  type: "home" | "work" | "other"
}

export function AddressBook() {
  const { toast } = useToast()
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "1",
      label: "Home",
      name: "John Doe",
      address: "123 Main Street, Apt 4B",
      city: "New York",
      zipCode: "10001",
      phone: "(555) 123-4567",
      isDefault: true,
      type: "home",
    },
  ])

  const [isAddingAddress, setIsAddingAddress] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [newAddress, setNewAddress] = useState<Omit<Address, "id">>({
    label: "",
    name: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
    isDefault: false,
    type: "home",
  })

  const handleAddAddress = () => {
    if (!newAddress.label || !newAddress.address || !newAddress.city || !newAddress.zipCode) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const address: Address = {
      ...newAddress,
      id: Math.random().toString(36).substr(2, 9),
    }

    setAddresses((prev) => [...prev, address])
    setNewAddress({
      label: "",
      name: "",
      address: "",
      city: "",
      zipCode: "",
      phone: "",
      isDefault: false,
      type: "home",
    })
    setIsAddingAddress(false)

    toast({
      title: "Address added",
      description: "Your new address has been saved.",
    })
  }

  const handleDeleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id))
    toast({
      title: "Address deleted",
      description: "The address has been removed from your address book.",
    })
  }

  const handleSetDefault = (id: string) => {
    setAddresses((prev) =>
      prev.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    )
    toast({
      title: "Default address updated",
      description: "This address is now your default delivery address.",
    })
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "home":
        return <Home className="w-4 h-4" />
      case "work":
        return <Building className="w-4 h-4" />
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Address Book</CardTitle>
              <CardDescription>Manage your delivery addresses</CardDescription>
            </div>
            <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
              <DialogTrigger asChild>
                <Button className="bg-orange-600 hover:bg-orange-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Address
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Address</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="label">Address Label *</Label>
                      <Input
                        id="label"
                        placeholder="Home, Work, etc."
                        value={newAddress.label}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, label: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Type</Label>
                      <select
                        id="type"
                        className="w-full p-2 border rounded-md"
                        value={newAddress.type}
                        onChange={(e) =>
                          setNewAddress((prev) => ({ ...prev, type: e.target.value as "home" | "work" | "other" }))
                        }
                      >
                        <option value="home">Home</option>
                        <option value="work">Work</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={newAddress.name}
                      onChange={(e) => setNewAddress((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      placeholder="123 Main Street, Apt 4B"
                      value={newAddress.address}
                      onChange={(e) => setNewAddress((prev) => ({ ...prev, address: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, city: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        placeholder="10001"
                        value={newAddress.zipCode}
                        onChange={(e) => setNewAddress((prev) => ({ ...prev, zipCode: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="(555) 123-4567"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isDefault"
                      checked={newAddress.isDefault}
                      onChange={(e) => setNewAddress((prev) => ({ ...prev, isDefault: e.target.checked }))}
                    />
                    <Label htmlFor="isDefault">Set as default address</Label>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleAddAddress} className="flex-1 bg-orange-600 hover:bg-orange-700">
                      Add Address
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddingAddress(false)} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {addresses.map((address) => (
              <Card key={address.id} className={`border ${address.isDefault ? "border-orange-200 bg-orange-50" : ""}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(address.type)}
                        <h3 className="font-medium">{address.label}</h3>
                        {address.isDefault && <Badge className="bg-orange-600 text-white text-xs">Default</Badge>}
                      </div>

                      <div className="text-sm text-gray-600 space-y-1">
                        {address.name && <div>{address.name}</div>}
                        <div>{address.address}</div>
                        <div>
                          {address.city}, {address.zipCode}
                        </div>
                        {address.phone && <div>{address.phone}</div>}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {!address.isDefault && (
                        <Button variant="outline" size="sm" onClick={() => handleSetDefault(address.id)}>
                          Set Default
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteAddress(address.id)}
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {addresses.length === 0 && (
              <div className="text-center py-12">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No addresses saved</h3>
                <p className="text-gray-600">Add your first delivery address to get started</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
