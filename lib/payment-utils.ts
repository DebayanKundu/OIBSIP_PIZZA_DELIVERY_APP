// Payment processing utilities and validation

export const validateCardNumber = (number: string): boolean => {
  const cleaned = number.replace(/\s/g, "")

  // Basic length check
  if (cleaned.length < 13 || cleaned.length > 19) {
    return false
  }

  // Luhn algorithm for card validation
  let sum = 0
  let isEven = false

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = Number.parseInt(cleaned.charAt(i), 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

export const validateExpiryDate = (expiry: string): boolean => {
  const [month, year] = expiry.split("/")

  if (!month || !year || month.length !== 2 || year.length !== 2) {
    return false
  }

  const monthNum = Number.parseInt(month, 10)
  const yearNum = Number.parseInt(year, 10) + 2000

  if (monthNum < 1 || monthNum > 12) {
    return false
  }

  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1

  if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) {
    return false
  }

  return true
}

export const validateCVV = (cvv: string, cardType?: string): boolean => {
  if (cardType === "amex") {
    return cvv.length === 4 && /^\d{4}$/.test(cvv)
  }
  return cvv.length === 3 && /^\d{3}$/.test(cvv)
}

export const getCardType = (number: string): string => {
  const cleaned = number.replace(/\s/g, "")

  if (/^4/.test(cleaned)) return "visa"
  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return "mastercard"
  if (/^3[47]/.test(cleaned)) return "amex"
  if (/^6(?:011|5)/.test(cleaned)) return "discover"

  return "unknown"
}

export const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\s/g, "").replace(/[^0-9]/gi, "")
  const matches = cleaned.match(/\d{4,16}/g)
  const match = (matches && matches[0]) || ""
  const parts = []

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4))
  }

  if (parts.length) {
    return parts.join(" ")
  } else {
    return cleaned
  }
}

export const simulatePaymentProcessing = async (
  paymentMethod: string,
  amount: number,
): Promise<{ success: boolean; transactionId?: string; error?: string }> => {
  // Simulate different processing times for different payment methods
  const processingTimes = {
    card: 2000,
    "apple-pay": 1000,
    "google-pay": 1000,
    cash: 500,
  }

  const processingTime = processingTimes[paymentMethod as keyof typeof processingTimes] || 2000

  await new Promise((resolve) => setTimeout(resolve, processingTime))

  // Simulate payment failure (5% chance for cards, 0% for cash)
  const failureRate = paymentMethod === "cash" ? 0 : 0.05

  if (Math.random() < failureRate) {
    const errors = ["Card declined", "Insufficient funds", "Invalid card information", "Payment processor error"]
    return {
      success: false,
      error: errors[Math.floor(Math.random() * errors.length)],
    }
  }

  return {
    success: true,
    transactionId: Math.random().toString(36).substr(2, 9).toUpperCase(),
  }
}
