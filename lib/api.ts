// Exchange rate API helper
export async function getExchangeRate(from = "CNY", to = "GHS") {
  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    const data = await response.json()
    return data.rates[to] || null
  } catch (error) {
    console.error("Failed to fetch exchange rate:", error)
    return null
  }
}

// Shipping cost calculator
export function calculateShippingCost(
  weight: number,
  serviceType: "sea" | "air" | "local",
): { baseCost: number; tax: number; total: number } {
  const rates: Record<string, number> = {
    sea: 0.5,
    air: 2.5,
    local: 0.1,
  }

  const rate = rates[serviceType] || 0.5
  const baseCost = weight * rate
  const tax = baseCost * 0.15
  const total = baseCost + tax

  return { baseCost, tax, total }
}
