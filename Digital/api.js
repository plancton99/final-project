const API_URL = "https://dummyjson.com/products?limit=100"

export async function fetchProducts() {
  const response = await fetch(API_URL)
  const data = await response.json()
  const products = data.products

  return products
}
