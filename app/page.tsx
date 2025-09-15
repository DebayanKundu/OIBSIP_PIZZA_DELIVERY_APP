"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Truck, ChefHat } from "lucide-react"
import { AuthModal } from "@/components/auth-modal"
import { Header } from "@/components/header"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

export default function HomePage() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { user } = useAuth()

  const featuredPizzas = [
    {
      id: 1,
      name: "Margherita Supreme",
      description: "Fresh mozzarella, basil, and our signature tomato sauce",
      price: 18.99,
      image: "/margherita-pizza-with-fresh-basil.jpg",
      rating: 4.8,
      prepTime: "15-20 min",
    },
    {
      id: 2,
      name: "Pepperoni Deluxe",
      description: "Premium pepperoni with extra cheese and herbs",
      price: 21.99,
      image: "/pizza-pepperoni.png",
      rating: 4.9,
      prepTime: "12-18 min",
    },
    {
      id: 3,
      name: "BBQ Chicken Ranch",
      description: "Grilled chicken, BBQ sauce, red onions, and ranch drizzle",
      price: 24.99,
      image: "/bbq-chicken-pizza-with-ranch.jpg",
      rating: 4.7,
      prepTime: "18-25 min",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header onAuthClick={() => setShowAuthModal(true)} />

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200 mb-4">
              🍕 Now delivering in 30 minutes or less!
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 text-balance">
              Slice & Dice
              <span className="text-orange-600"> Pizzeria</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
              Authentic wood-fired pizzas made with the finest ingredients, delivered fresh to your door
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {user ? (
              <Link href="/menu">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg">
                  <ChefHat className="mr-2 h-5 w-5" />
                  Order Now
                </Button>
              </Link>
            ) : (
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg"
                onClick={() => setShowAuthModal(true)}
              >
                <ChefHat className="mr-2 h-5 w-5" />
                Order Now
              </Button>
            )}
            <Link href="/menu">
              <Button
                variant="outline"
                size="lg"
                className="border-orange-600 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg bg-transparent"
              >
                View Menu
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">10K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">4.9★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">25 min</div>
              <div className="text-gray-600">Avg Delivery Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Pizzas</h2>
            <p className="text-xl text-gray-600">Our most popular wood-fired creations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza) => (
              <Card key={pizza.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src={pizza.image || "/placeholder.svg"}
                    alt={pizza.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{pizza.name}</CardTitle>
                    <Badge variant="secondary" className="ml-2">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {pizza.rating}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-600">{pizza.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-orange-600">${pizza.price}</span>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {pizza.prepTime}
                    </div>
                  </div>
                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => !user && setShowAuthModal(true)}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wood-Fired Perfection</h3>
              <p className="text-gray-600">Authentic Italian wood-fired ovens for the perfect crust every time</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Hot, fresh pizzas delivered to your door in 30 minutes or less</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Ingredients</h3>
              <p className="text-gray-600">Only the finest, freshest ingredients sourced from local suppliers</p>
            </div>
          </div>
        </div>
      </section>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  )
}
