"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, History, MapPin, CreditCard, Bell, Shield, LogOut } from "lucide-react"
import { Header } from "@/components/header"
import { ProfileSettings } from "@/components/profile-settings"
import { OrderHistory } from "@/components/order-history"
import { AddressBook } from "@/components/address-book"
import { PaymentMethods } from "@/components/payment-methods"
import { NotificationSettings } from "@/components/notification-settings"
import { useAuth } from "@/hooks/use-auth"
import { useOrders } from "@/hooks/use-orders"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { getUserOrders } = useOrders()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("profile")

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onAuthClick={() => {}} />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Please sign in</h1>
          <p className="text-gray-600 mb-8">You need to be signed in to access your account.</p>
          <Link href="/">
            <Button className="bg-orange-600 hover:bg-orange-700">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    )
  }

  const userOrders = getUserOrders(user.id)
  const recentOrders = userOrders.slice(0, 3)

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAuthClick={() => {}} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Account Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
              <p className="text-gray-600">Manage your profile, orders, and preferences</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Account Overview Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-orange-600" />
                </div>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
                <Badge className="bg-green-100 text-green-800 mt-2">
                  Member since {new Date(user.createdAt).getFullYear()}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{userOrders.length}</div>
                    <div className="text-sm text-gray-600">Total Orders</div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Recent Activity</h4>
                    {recentOrders.length > 0 ? (
                      recentOrders.map((order) => (
                        <div key={order.id} className="text-xs text-gray-600">
                          Order #{order.id} - {new Date(order.createdAt).toLocaleDateString()}
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No recent orders</div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Account Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
                <TabsTrigger value="profile" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Profile</span>
                </TabsTrigger>
                <TabsTrigger value="orders" className="flex items-center gap-2">
                  <History className="w-4 h-4" />
                  <span className="hidden sm:inline">Orders</span>
                </TabsTrigger>
                <TabsTrigger value="addresses" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="hidden sm:inline">Addresses</span>
                </TabsTrigger>
                <TabsTrigger value="payments" className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <span className="hidden sm:inline">Payment</span>
                </TabsTrigger>
                <TabsTrigger value="notifications" className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <span className="hidden sm:inline">Notifications</span>
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Security</span>
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <TabsContent value="profile">
                  <ProfileSettings />
                </TabsContent>

                <TabsContent value="orders">
                  <OrderHistory />
                </TabsContent>

                <TabsContent value="addresses">
                  <AddressBook />
                </TabsContent>

                <TabsContent value="payments">
                  <PaymentMethods />
                </TabsContent>

                <TabsContent value="notifications">
                  <NotificationSettings />
                </TabsContent>

                <TabsContent value="security">
                  <Card>
                    <CardHeader>
                      <CardTitle>Security Settings</CardTitle>
                      <CardDescription>Manage your account security and privacy</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">Change Password</h4>
                            <p className="text-sm text-gray-600">Update your account password</p>
                          </div>
                          <Button variant="outline">Change</Button>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">Two-Factor Authentication</h4>
                            <p className="text-sm text-gray-600">Add an extra layer of security</p>
                          </div>
                          <Button variant="outline">Enable</Button>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">Login Activity</h4>
                            <p className="text-sm text-gray-600">View recent login attempts</p>
                          </div>
                          <Button variant="outline">View</Button>
                        </div>

                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">Delete Account</h4>
                            <p className="text-sm text-gray-600">Permanently delete your account</p>
                          </div>
                          <Button
                            variant="outline"
                            className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
