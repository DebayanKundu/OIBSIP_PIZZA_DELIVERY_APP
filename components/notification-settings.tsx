"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Bell, Mail, MessageSquare, Smartphone } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function NotificationSettings() {
  const { toast } = useToast()
  const [settings, setSettings] = useState({
    orderUpdates: {
      email: true,
      sms: true,
      push: true,
    },
    promotions: {
      email: true,
      sms: false,
      push: true,
    },
    newsletter: {
      email: true,
      sms: false,
      push: false,
    },
    reminders: {
      email: true,
      sms: false,
      push: true,
    },
  })

  const handleSave = () => {
    // Save settings to localStorage or API
    localStorage.setItem("pizza-app-notifications", JSON.stringify(settings))
    toast({
      title: "Settings saved",
      description: "Your notification preferences have been updated.",
    })
  }

  const updateSetting = (category: string, type: string, value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [type]: value,
      },
    }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>Choose how you want to receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Order Updates */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-600" />
              <h3 className="font-medium">Order Updates</h3>
            </div>
            <p className="text-sm text-gray-600">Get notified about your order status and delivery updates</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="order-email">Email</Label>
                </div>
                <Switch
                  id="order-email"
                  checked={settings.orderUpdates.email}
                  onCheckedChange={(value) => updateSetting("orderUpdates", "email", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="order-sms">SMS</Label>
                </div>
                <Switch
                  id="order-sms"
                  checked={settings.orderUpdates.sms}
                  onCheckedChange={(value) => updateSetting("orderUpdates", "sms", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="order-push">Push</Label>
                </div>
                <Switch
                  id="order-push"
                  checked={settings.orderUpdates.push}
                  onCheckedChange={(value) => updateSetting("orderUpdates", "push", value)}
                />
              </div>
            </div>
          </div>

          {/* Promotions */}
          <div className="space-y-4">
            <h3 className="font-medium">Promotions & Deals</h3>
            <p className="text-sm text-gray-600">Receive notifications about special offers and discounts</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="promo-email">Email</Label>
                </div>
                <Switch
                  id="promo-email"
                  checked={settings.promotions.email}
                  onCheckedChange={(value) => updateSetting("promotions", "email", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="promo-sms">SMS</Label>
                </div>
                <Switch
                  id="promo-sms"
                  checked={settings.promotions.sms}
                  onCheckedChange={(value) => updateSetting("promotions", "sms", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="promo-push">Push</Label>
                </div>
                <Switch
                  id="promo-push"
                  checked={settings.promotions.push}
                  onCheckedChange={(value) => updateSetting("promotions", "push", value)}
                />
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-medium">Newsletter</h3>
            <p className="text-sm text-gray-600">Stay updated with our latest news and menu additions</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="newsletter-email">Email</Label>
                </div>
                <Switch
                  id="newsletter-email"
                  checked={settings.newsletter.email}
                  onCheckedChange={(value) => updateSetting("newsletter", "email", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="newsletter-sms">SMS</Label>
                </div>
                <Switch
                  id="newsletter-sms"
                  checked={settings.newsletter.sms}
                  onCheckedChange={(value) => updateSetting("newsletter", "sms", value)}
                />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-gray-500" />
                  <Label htmlFor="newsletter-push">Push</Label>
                </div>
                <Switch
                  id="newsletter-push"
                  checked={settings.newsletter.push}
                  onCheckedChange={(value) => updateSetting("newsletter", "push", value)}
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button onClick={handleSave} className="bg-orange-600 hover:bg-orange-700">
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
