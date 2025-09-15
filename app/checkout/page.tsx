"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Truck, Clock, MapPin } from "lucide-react"
import { Header } from "@/components/header"
import { PaymentForm } from "@/components/payment-form"
import { OrderSummary } from "@/components/order-summary"
import { useAuth } from "@/hooks/use-auth"
import { useCart } from "@/hooks/use-cart"
import { useOrders } from "@/hooks/use-orders"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CheckoutPage() {
  const { user } = useAuth()
  const { items, getTotalPrice, clearCart } = useCart()
  const { createOrder } = useOrders()
  const router = useRouter()
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(false)
  const [deliveryType, setDeliveryType] = useState("delivery")

  const [deliveryInfo, setDeliveryInfo] = useState({
    address: "",
    city: "",
    zipCode: "",
    phone: user?.phone || "",
    instructions: "",
  })

  const subtotal = getTotalPrice()
  const deliveryFee = deliveryType === "delivery" && subtotal < 25 ? 3.99 : 0
  const tax = subtotal * 0.08
  const total = subtotal + deliveryFee + tax

  const handlePaymentSubmit = async (paymentData: any) => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to place an order.",
        variant: "destructive",
      })
      return
    }

    if (deliveryType === "delivery" && (!deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.zipCode)) {
      toast({
        title: "Delivery information required",
        description: "Please fill in all delivery details.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Simulate payment processing with different methods
      let processingTime = 2000
      if (paymentData.method === "apple-pay" || paymentData.method === "google-pay") {
        processingTime = 1000 // Faster for digital wallets
      }

      await new Promise((resolve) => setTimeout(resolve, processingTime))

      // Simulate payment failure for demo (5% chance)
      if (Math.random() < 0.05) {
        throw new Error("Payment declined")
      }

      const order = await createOrder({
        items,
        deliveryType,
        deliveryInfo: deliveryType === "delivery" ? deliveryInfo : null,
        paymentMethod: paymentData.method,
        subtotal,
        deliveryFee,
        tax,
        total,
      })

      clearCart()

      toast({
        title: "Order placed successfully!",
        description: `Your order #${order.id} has been confirmed. ${
          paymentData.method === "cash"
            ? "Please have exact change ready for delivery."
            : "Payment processed successfully."
        }`,
      })

      router.push(`/orders/${order.id}`)
    } catch (error) {
      toast({
        title: "Payment failed",
        description:
          error instanceof Error ? error.message : "There was an error processing your payment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onAuthClick={() => {}} />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Please sign in</h1>
          <p className="text-gray-600 mb-8">You need to be signed in to place an order.</p>
          <Link href="/">
            <Button className="bg-orange-600 hover:bg-orange-700">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onAuthClick={() => {}} />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add some items to your cart before checkout.</p>
          <Link href="/menu">
            <Button className="bg-orange-600 hover:bg-orange-700">Browse Menu</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAuthClick={() => {}} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cart
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Secure Checkout</h1>
          <Badge className="bg-green-100 text-green-800">SSL Encrypted</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Delivery Options
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={deliveryType} onValueChange={setDeliveryType}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            <Truck className="w-4 h-4" />
                            Delivery
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            25-35 minutes
                          </div>
                        </div>
                        <div className="text-right">
                          {subtotal >= 25 ? (
                            <Badge className="bg-green-100 text-green-800">FREE</Badge>
                          ) : (
                            <span className="font-medium">$3.99</span>
                          )}
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Pickup
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            15-20 minutes
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">FREE</Badge>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Delivery Information */}
            {deliveryType === "delivery" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Delivery Information
                  </CardTitle>
                  <CardDescription>We deliver within 5 miles of our location</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label htmlFor="address">Street Address *</Label>
                      <Input
                        id="address"
                        placeholder="123 Main Street, Apt 4B"
                        value={deliveryInfo.address}
                        onChange={(e) => setDeliveryInfo((prev) => ({ ...prev, address: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        value={deliveryInfo.city}
                        onChange={(e) => setDeliveryInfo((prev) => ({ ...prev, city: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code *</Label>
                      <Input
                        id="zipCode"
                        placeholder="10001"
                        value={deliveryInfo.zipCode}
                        onChange={(e) => setDeliveryInfo((prev) => ({ ...prev, zipCode: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        placeholder="(555) 123-4567"
                        value={deliveryInfo.phone}
                        onChange={(e) => setDeliveryInfo((prev) => ({ ...prev, phone: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="instructions">Delivery Instructions</Label>
                      <Textarea
                        id="instructions"
                        placeholder="Ring doorbell, leave at door, gate code, etc."
                        value={deliveryInfo.instructions}
                        onChange={(e) => setDeliveryInfo((prev) => ({ ...prev, instructions: e.target.value }))}
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pickup Information */}
            {deliveryType === "pickup" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Pickup Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 p-4 bg-orange-50 rounded-lg">
                    <div className="font-semibold text-orange-900">Slice & Dice Pizzeria</div>
                    <div className="text-orange-800">123 Pizza Street, New York, NY 10001</div>
                    <div className="text-sm text-orange-700">📞 (555) 123-PIZZA | 🕒 Open until 11 PM</div>
                    <div className="text-xs text-orange-600">Please bring a valid ID and your order confirmation</div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Payment Form */}
            <PaymentForm total={total} onPaymentSubmit={handlePaymentSubmit} isLoading={isLoading} />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              items={items}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              tax={tax}
              total={total}
              deliveryType={deliveryType}
              estimatedTime={deliveryType === "delivery" ? "25-35 min" : "15-20 min"}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
