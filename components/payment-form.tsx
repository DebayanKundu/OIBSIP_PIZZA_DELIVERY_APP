"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, Wallet, DollarSign, Lock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PaymentFormProps {
  total: number
  onPaymentSubmit: (paymentData: any) => Promise<void>
  isLoading: boolean
}

export function PaymentForm({ total, onPaymentSubmit, isLoading }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
    zipCode: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  const validateCard = () => {
    const newErrors: Record<string, string> = {}

    if (paymentMethod === "card") {
      if (!cardData.number || cardData.number.replace(/\s/g, "").length < 16) {
        newErrors.number = "Please enter a valid card number"
      }
      if (!cardData.expiry || cardData.expiry.length < 5) {
        newErrors.expiry = "Please enter a valid expiry date"
      }
      if (!cardData.cvv || cardData.cvv.length < 3) {
        newErrors.cvv = "Please enter a valid CVV"
      }
      if (!cardData.name.trim()) {
        newErrors.name = "Please enter the name on card"
      }
      if (!cardData.zipCode || cardData.zipCode.length < 5) {
        newErrors.zipCode = "Please enter a valid ZIP code"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateCard()) {
      toast({
        title: "Payment information incomplete",
        description: "Please fill in all required payment details.",
        variant: "destructive",
      })
      return
    }

    await onPaymentSubmit({
      method: paymentMethod,
      cardData: paymentMethod === "card" ? cardData : null,
    })
  }

  const getCardType = (number: string) => {
    const num = number.replace(/\s/g, "")
    if (num.startsWith("4")) return "Visa"
    if (num.startsWith("5") || num.startsWith("2")) return "Mastercard"
    if (num.startsWith("3")) return "American Express"
    return "Card"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Secure Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Payment Methods */}
        <div>
          <Label className="text-base font-medium mb-4 block">Payment Method</Label>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span className="font-medium">Credit/Debit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        Visa
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Mastercard
                      </Badge>
                    </div>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="apple-pay" id="apple-pay" />
                <Label htmlFor="apple-pay" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Apple Pay</span>
                    <Badge className="bg-black text-white text-xs">Fast</Badge>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="google-pay" id="google-pay" />
                <Label htmlFor="google-pay" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Google Pay</span>
                    <Badge className="bg-blue-600 text-white text-xs">Fast</Badge>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Cash on Delivery</span>
                    <Badge variant="outline" className="text-xs">
                      No fees
                    </Badge>
                  </div>
                </Label>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* Card Details Form */}
        {paymentMethod === "card" && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <Label htmlFor="card-number">Card Number</Label>
              <div className="relative">
                <Input
                  id="card-number"
                  placeholder="1234 5678 9012 3456"
                  value={cardData.number}
                  onChange={(e) => {
                    const formatted = formatCardNumber(e.target.value)
                    setCardData((prev) => ({ ...prev, number: formatted }))
                    if (errors.number) setErrors((prev) => ({ ...prev, number: "" }))
                  }}
                  maxLength={19}
                  className={errors.number ? "border-red-500" : ""}
                />
                {cardData.number && (
                  <div className="absolute right-3 top-3 text-xs text-gray-500">{getCardType(cardData.number)}</div>
                )}
              </div>
              {errors.number && <p className="text-sm text-red-600">{errors.number}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={cardData.expiry}
                  onChange={(e) => {
                    const formatted = formatExpiry(e.target.value)
                    setCardData((prev) => ({ ...prev, expiry: formatted }))
                    if (errors.expiry) setErrors((prev) => ({ ...prev, expiry: "" }))
                  }}
                  maxLength={5}
                  className={errors.expiry ? "border-red-500" : ""}
                />
                {errors.expiry && <p className="text-sm text-red-600">{errors.expiry}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={cardData.cvv}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").substring(0, 4)
                    setCardData((prev) => ({ ...prev, cvv: value }))
                    if (errors.cvv) setErrors((prev) => ({ ...prev, cvv: "" }))
                  }}
                  maxLength={4}
                  className={errors.cvv ? "border-red-500" : ""}
                />
                {errors.cvv && <p className="text-sm text-red-600">{errors.cvv}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="card-name">Name on Card</Label>
              <Input
                id="card-name"
                placeholder="John Doe"
                value={cardData.name}
                onChange={(e) => {
                  setCardData((prev) => ({ ...prev, name: e.target.value }))
                  if (errors.name) setErrors((prev) => ({ ...prev, name: "" }))
                }}
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="zip-code">Billing ZIP Code</Label>
              <Input
                id="zip-code"
                placeholder="12345"
                value={cardData.zipCode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").substring(0, 5)
                  setCardData((prev) => ({ ...prev, zipCode: value }))
                  if (errors.zipCode) setErrors((prev) => ({ ...prev, zipCode: "" }))
                }}
                maxLength={5}
                className={errors.zipCode ? "border-red-500" : ""}
              />
              {errors.zipCode && <p className="text-sm text-red-600">{errors.zipCode}</p>}
            </div>
          </div>
        )}

        {/* Digital Wallet Messages */}
        {(paymentMethod === "apple-pay" || paymentMethod === "google-pay") && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              You'll be redirected to {paymentMethod === "apple-pay" ? "Apple Pay" : "Google Pay"} to complete your
              payment securely.
            </p>
          </div>
        )}

        {/* Cash Payment Message */}
        {paymentMethod === "cash" && (
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              You'll pay with cash when your order is delivered. Please have exact change ready.
            </p>
          </div>
        )}

        {/* Security Notice */}
        <div className="flex items-center gap-2 text-xs text-gray-500 p-3 bg-gray-50 rounded">
          <Lock className="w-4 h-4" />
          <span>Your payment information is encrypted and secure. We never store your card details.</span>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-orange-600 hover:bg-orange-700 text-lg py-6"
        >
          {isLoading ? (
            "Processing Payment..."
          ) : (
            <>
              <Lock className="w-5 h-5 mr-2" />
              Pay ${total.toFixed(2)}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
