import { fetchProducts } from "./api.js"
import {
  setLoading,
  showError,
  clearError,
  renderCategories,
  renderProducts,
  renderCart
} from "./ui.js"

const searchInput = document.getElementById("search")
const categoryFilter = document.getElementById("category-filter")
const productsEl = document.getElementById("products")
const cartItemsEl = document.getElementById("cart-items")
const retryBtn = document.getElementById("retry-btn")
const userForm = document.getElementById("user-form")
const usernameInput = document.getElementById("username")
const userMessage = document.getElementById("user-message")

const USER_KEY = "mini-shop-username"

let products = []
let cart = []

function showUserMessage(text, isError) {
  userMessage.textContent = text
  userMessage.hidden = false

  if (isError) {
    userMessage.classList.add("error")
  } else {
    userMessage.classList.remove("error")
  }
}

function saveUsername(name) {
  usernameInput.value = name
  localStorage.setItem(USER_KEY, name)

  const message = "გამარჯობა, " + name + "!"
  showUserMessage(message)
}

function loadUsername() {
  const savedName = localStorage.getItem(USER_KEY)

  if (savedName) {
    usernameInput.value = savedName

    const message = "კეთილი იყოს თქვენი დაბრუნება, " + savedName + "!"
    showUserMessage(message)
  }
}

function handleUserSubmit(event) {
  event.preventDefault()

  const name = usernameInput.value.trim()

  if (name === "") {
    showUserMessage("გთხოვთ, შეიყვანოთ სახელი.", true)
  } else {
    saveUsername(name)
  }
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId)

  if (existingItem) {
    existingItem.quantity = existingItem.quantity + 1
  } else {
    const product = products.find(item => item.id === productId)

    const newItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1
    }

    cart.push(newItem)
  }

  renderCart(cart)
}

function removeFromCart(item) {
  cart = cart.filter(function (cartItem) {
    return cartItem !== item
  })

  renderCart(cart)
}

function changeQuantity(item, amount) {
  item.quantity = item.quantity + amount

  if (item.quantity === 0) {
    removeFromCart(item)
  } else {
    renderCart(cart)
  }
}

function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase()
  const selectedCategory = categoryFilter.value

  const filteredProducts = products.filter(function (product) {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory
    const matchesSearch = product.title.toLowerCase().includes(searchTerm)

    return matchesCategory && matchesSearch
  })

  renderProducts(filteredProducts)
}

async function loadProducts() {
  clearError()
  setLoading(true)

  try {
    products = await fetchProducts()
    renderCategories(products)
    applyFilters()
  } catch (error) {
    console.error(error)

    const errorMessage = "მონაცემების ჩატვირთვა ვერ მოხერხდა. სცადეთ თავიდან."
    showError(errorMessage)
  }

  setLoading(false)
}

productsEl.addEventListener("click", function (event) {
  const button = event.target.closest(".add-to-cart")

  if (!button) {
    return
  }

  const productId = Number(button.dataset.id)
  addToCart(productId)
})

cartItemsEl.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]")

  if (!button) {
    return
  }

  const quantityContainer = button.closest(".quantity")
  const productId = Number(quantityContainer.dataset.id)
  const item = cart.find(cartItem => cartItem.id === productId)
  const action = button.dataset.action

  if (action === "remove") {
    removeFromCart(item)
  } else if (action === "increase") {
    changeQuantity(item, 1)
  } else if (action === "decrease") {
    changeQuantity(item, -1)
  }
})

userForm.addEventListener("submit", handleUserSubmit)
searchInput.addEventListener("input", applyFilters)
categoryFilter.addEventListener("change", applyFilters)
retryBtn.addEventListener("click", loadProducts)

loadUsername()
renderCart(cart)
loadProducts()
