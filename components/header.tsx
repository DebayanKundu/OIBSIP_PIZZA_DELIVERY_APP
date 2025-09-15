"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ShoppingCart, User, Menu, Phone, MapPin } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useCart } from "@/hooks/use-cart"
import Link from "next/link"

interface HeaderProps {
  onAuthClick: () => void
}

export function Header({ onAuthClick }: HeaderProps) {
  const { user, logout } = useAuth()
  const { getTotalItems } = useCart()
  const cartItems = getTotalItems()

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm border-b">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span>(555) 123-PIZZA</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>Free delivery within 5 miles</span>
            </div>
          </div>
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Open until 11 PM</Badge>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-orange-600 hover:text-orange-700">
              Slice & Dice
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/menu" className="text-gray-700 hover:text-orange-600 font-medium">
              Menu
            </Link>
            <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">
              Deals
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">
              Track Order
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">
              About
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link href="/cart">
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <ShoppingCart className="w-4 h-4" />
                {cartItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs px-1 min-w-[1.25rem] h-5">
                    {cartItems}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    {user.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <Link href="/account">
                    <DropdownMenuItem>My Account</DropdownMenuItem>
                  </Link>
                  <Link href="/account">
                    <DropdownMenuItem>Order History</DropdownMenuItem>
                  </Link>
                  <Link href="/account">
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={onAuthClick} size="sm">
                Sign In
              </Button>
            )}

            {/* Mobile menu */}
            <Button variant="outline" size="sm" className="md:hidden bg-transparent">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
