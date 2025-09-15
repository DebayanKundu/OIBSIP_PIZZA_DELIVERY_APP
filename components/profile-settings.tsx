"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Camera, Save } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

export function ProfileSettings() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: "",
    birthday: "",
    preferences: {
      favoriteSize: "large",
      favoriteCrust: "thin",
      dietaryRestrictions: "",
    },
  })

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update user data in localStorage
      const users = JSON.parse(localStorage.getItem("pizza-app-users") || "[]")
      const updatedUsers = users.map((u: any) =>
        u.id === user?.id
          ? {
              ...u,
              name: profileData.name,
              email: profileData.email,
              phone: profileData.phone,
            }
          : u,
      )
      localStorage.setItem("pizza-app-users", JSON.stringify(updatedUsers))

      // Update current user
      const updatedUser = { ...user, ...profileData }
      localStorage.setItem("pizza-app-user", JSON.stringify(updatedUser))

      toast({
        title: "Profile updated",
        description: "Your profile has been successfully updated.",
      })
    } catch (error) {
      toast({
        title: "Update failed",
        description: "There was an error updating your profile.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Profile Picture */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Picture</CardTitle>
          <CardDescription>Update your profile photo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-2xl bg-orange-100 text-orange-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-transparent"
                variant="outline"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div>
              <h3 className="font-medium">{user?.name}</h3>
              <p className="text-sm text-gray-600">Member since {new Date(user?.createdAt || "").getFullYear()}</p>
              <Badge className="bg-orange-100 text-orange-800 mt-2">Pizza Lover</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={profileData.phone}
                onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthday">Birthday (Optional)</Label>
              <Input
                id="birthday"
                type="date"
                value={profileData.birthday}
                onChange={(e) => setProfileData((prev) => ({ ...prev, birthday: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio (Optional)</Label>
            <Textarea
              id="bio"
              placeholder="Tell us a bit about yourself..."
              value={profileData.bio}
              onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Pizza Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Pizza Preferences</CardTitle>
          <CardDescription>Help us personalize your experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="favoriteSize">Favorite Size</Label>
              <select
                id="favoriteSize"
                className="w-full p-2 border rounded-md"
                value={profileData.preferences.favoriteSize}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    preferences: { ...prev.preferences, favoriteSize: e.target.value },
                  }))
                }
              >
                <option value="small">Small (10")</option>
                <option value="medium">Medium (12")</option>
                <option value="large">Large (14")</option>
                <option value="xlarge">X-Large (16")</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="favoriteCrust">Favorite Crust</Label>
              <select
                id="favoriteCrust"
                className="w-full p-2 border rounded-md"
                value={profileData.preferences.favoriteCrust}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    preferences: { ...prev.preferences, favoriteCrust: e.target.value },
                  }))
                }
              >
                <option value="thin">Thin Crust</option>
                <option value="thick">Thick Crust</option>
                <option value="stuffed">Stuffed Crust</option>
                <option value="gluten-free">Gluten-Free</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietary">Dietary Restrictions</Label>
            <Input
              id="dietary"
              placeholder="e.g., Vegetarian, Vegan, No nuts..."
              value={profileData.preferences.dietaryRestrictions}
              onChange={(e) =>
                setProfileData((prev) => ({
                  ...prev,
                  preferences: { ...prev.preferences, dietaryRestrictions: e.target.value },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isLoading} className="bg-orange-600 hover:bg-orange-700">
          <Save className="w-4 h-4 mr-2" />
          {isLoading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  )
}
