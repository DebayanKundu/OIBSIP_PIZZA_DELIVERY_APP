"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Truck, MapPin } from "lucide-react"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface OrderSummaryProps {
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  tax: number
  total: number
  deliveryType: "delivery" | "pickup"
  estimatedTime?: string
}

export function OrderSummary({
  items,
  subtotal,
  deliveryFee,
  tax,
  total,
  deliveryType,
  estimatedTime,
}: OrderSummaryProps) {
  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
        <CardDescription>
          {items.length} {items.length === 1 ? "item" : "items"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Items */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex gap-3 flex-1">
                <div className="w-12 h-12 flex-shrink-0">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{item.name}</div>
                  <div className="text-xs text-gray-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </div>
                </div>
              </div>
              <div className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>{deliveryType === "delivery" ? "Delivery Fee" : "Pickup Fee"}</span>
            <span>
              {deliveryFee === 0 ? (
                <span className="text-green-600 font-medium">FREE</span>
              ) : (
                `$${deliveryFee.toFixed(2)}`
              )}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Tax & Fees</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          {deliveryFee > 0 && subtotal < 25 && (
            <div className="text-xs text-gray-500 bg-orange-50 p-2 rounded">
              💡 Add ${(25 - subtotal).toFixed(2)} more for free delivery!
            </div>
          )}
        </div>

        <Separator />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-orange-600">${total.toFixed(2)}</span>
        </div>

        {/* Delivery Info */}
        <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded">
          {deliveryType === "delivery" ? (
            <>
              <Truck className="w-4 h-4" />
              <span>Delivery: {estimatedTime || "25-35 min"}</span>
            </>
          ) : (
            <>
              <MapPin className="w-4 h-4" />
              <span>Pickup: {estimatedTime || "15-20 min"}</span>
            </>
          )}
        </div>

        {/* Promo Notice */}
        <div className="text-xs text-center text-gray-500 bg-blue-50 p-2 rounded">
          🎉 First-time customers: Use code <strong>FIRST10</strong> for 10% off!
        </div>
      </CardContent>
    </Card>
  )
}
