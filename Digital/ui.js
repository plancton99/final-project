const productsEl = document.getElementById("products")
const emptyStateEl = document.getElementById("empty-state")
const loaderEl = document.getElementById("loader")
const errorEl = document.getElementById("error")
const errorMessageEl = document.getElementById("error-message")
const categoryFilterEl = document.getElementById("category-filter")
const cartItemsEl = document.getElementById("cart-items")
const cartCountEl = document.getElementById("cart-count")
const cartTotalEl = document.getElementById("cart-total")

export function setLoading(isLoading) {
  loaderEl.hidden = !isLoading
}

export function showError(message) {
  errorMessageEl.textContent = message
  errorEl.hidden = false
}

export function clearError() {
  errorEl.hidden = true
}

export function renderCategories(products) {
  const categories = []

  for (const product of products) {
    if (!categories.includes(product.category)) {
      categories.push(product.category)
    }
  }

  categories.sort()

  const categoryOptions = categories.map(function (category) {
    return `<option>${category}</option>`
  })

  const defaultOption = '<option value="all">ყველა კატეგორია</option>'
  const optionsHtml = categoryOptions.join("")

  categoryFilterEl.innerHTML = defaultOption + optionsHtml
}

export function renderProducts(products) {
  if (products.length === 0) {
    emptyStateEl.hidden = false
  } else {
    emptyStateEl.hidden = true
  }

  const productCards = products.map(function (product) {
    return `
      <article class="product-card">
        <img src="${product.thumbnail}" alt="${product.title}" loading="lazy"/>
        <div class="product-info">
          <span class="category">${product.category}</span>
          <h3>${product.title}</h3>
          <div class="product-bottom">
            <span class="price">$${product.price.toFixed(2)}</span>
            <button class="add-to-cart" type="button" data-id="${product.id}">დამატება</button>
          </div>
        </div>
      </article>
    `
  })

  productsEl.innerHTML = productCards.join("")
}

export function renderCart(cart) {
  const itemCount = cart.reduce(function (count, item) {
    return count + item.quantity
  }, 0)

  cartCountEl.textContent = itemCount

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">კალათა ცარიელია.</p>'
  } else {
    const cartItems = cart.map(function (item) {
      return `
        <div class="cart-item">
          <p class="cart-item-title">${item.title}</p>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          <div class="quantity" data-id="${item.id}">
            <button type="button" data-action="decrease">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase">+</button>
            <button class="remove" type="button" data-action="remove">×</button>
          </div>
        </div>
      `
    })

    cartItemsEl.innerHTML = cartItems.join("")
  }

  const totalPrice = cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity
  }, 0)

  const formattedTotal = `$${totalPrice.toFixed(2)}`
  cartTotalEl.textContent = formattedTotal
}
