"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface Order {
  id: string
  userId: string
  items: OrderItem[]
  deliveryType: "delivery" | "pickup"
  deliveryInfo?: {
    address: string
    city: string
    zipCode: string
    phone: string
    instructions: string
  } | null
  paymentMethod: "card" | "cash"
  subtotal: number
  deliveryFee: number
  tax: number
  total: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "out-for-delivery" | "delivered" | "cancelled"
  createdAt: string
  estimatedDelivery: string
}

interface OrdersContextType {
  orders: Order[]
  createOrder: (
    orderData: Omit<Order, "id" | "userId" | "status" | "createdAt" | "estimatedDelivery">,
  ) => Promise<Order>
  getOrder: (id: string) => Order | undefined
  getUserOrders: (userId: string) => Order[]
  updateOrderStatus: (id: string, status: Order["status"]) => void
  cancelOrder: (id: string) => void
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem("pizza-app-orders")
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
  }, [])

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem("pizza-app-orders", JSON.stringify(orders))
  }, [orders])

  const createOrder = async (
    orderData: Omit<Order, "id" | "userId" | "status" | "createdAt" | "estimatedDelivery">,
  ): Promise<Order> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const currentUser = JSON.parse(localStorage.getItem("pizza-app-user") || "{}")

    const newOrder: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: currentUser.id,
      status: "pending",
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + (orderData.deliveryType === "delivery" ? 35 : 20) * 60000).toISOString(),
    }

    setOrders((prevOrders) => [newOrder, ...prevOrders])

    // Simulate order status updates
    setTimeout(() => updateOrderStatus(newOrder.id, "confirmed"), 2000)
    setTimeout(() => updateOrderStatus(newOrder.id, "preparing"), 5000)

    return newOrder
  }

  const getOrder = (id: string) => {
    return orders.find((order) => order.id === id)
  }

  const getUserOrders = (userId: string) => {
    return orders
      .filter((order) => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prevOrders) => prevOrders.map((order) => (order.id === id ? { ...order, status } : order)))
  }

  const cancelOrder = (id: string) => {
    updateOrderStatus(id, "cancelled")
  }

  return (
    <OrdersContext.Provider
      value={{
        orders,
        createOrder,
        getOrder,
        getUserOrders,
        updateOrderStatus,
        cancelOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrdersProvider")
  }
  return context
}
