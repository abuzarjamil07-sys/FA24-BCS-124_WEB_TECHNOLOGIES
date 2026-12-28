
// ==========================================
// STEP 1: CART FUNCTIONS
// ==========================================

// Get saved cart
function getCart() {
    let savedCart = localStorage.getItem("russetCart");

    if (savedCart === null) {
        return [];
    }

    return JSON.parse(savedCart);
}

// Save cart
function saveCart(cart) {
    localStorage.setItem("russetCart", JSON.stringify(cart));
}

// Cart array
let cart = getCart();

// Update cart counter
function updateCartCount() {
    let cartCount = document.getElementById("cart-count");

    if (cartCount !== null) {
        let totalItems = cart.reduce(function(sum, item) {
            return sum + item.quantity;
        }, 0);

        cartCount.textContent = totalItems;
    }
}


// ==========================================
// STEP 2: LOAD PRODUCTS FROM DATABASE
// ==========================================

let productList = document.getElementById("product-list");

if (productList !== null) {

    fetch("http://localhost:5000/api/products")

        .then(function(response) {
            return response.json();
        })

        .then(function(products) {

            let productHTML = products.map(function(product) {

                return `
                    <div class="col-6 col-md-4 col-lg-3">

                        <div class="card h-100">

                            <img src="${product.image}"
                                 class="card-img-top"
                                 alt="${product.name}">

                            <div class="card-body d-flex flex-column">

                                <h3 class="card-title fs-6">
                                    ${product.name}
                                </h3>

                                <p class="fw-bold">
                                    Rs. ${product.price.toLocaleString("en-PK")}
                                </p>

                                <button
                                    class="btn btn-dark mt-auto add-to-cart"
                                    data-id="${product._id}">

                                    Add to Cart

                                </button>

                            </div>

                        </div>

                    </div>
                `;

            });

            productList.innerHTML = productHTML.join("");

            // Add click events to buttons
            let addButtons = document.querySelectorAll(".add-to-cart");

            addButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    let productId = button.getAttribute("data-id");

                    let selectedProduct = products.find(function(product) {
                        return product._id === productId;
                    });

                    let existingProduct = cart.find(function(item) {
                        return item.id === productId;
                    });

                    if (existingProduct !== undefined) {

                        existingProduct.quantity++;

                    } else {

                        cart.push({
                            id: selectedProduct._id,
                            name: selectedProduct.name,
                            price: selectedProduct.price,
                            image: selectedProduct.image,
                            quantity: 1
                        });

                    }

                    saveCart(cart);
                    updateCartCount();

                    alert(selectedProduct.name + " added to cart!");

                });

            });

        })

        .catch(function(error) {
            console.log("Error loading products:", error);
        });

}


// ==========================================
// STEP 3: DISPLAY CART
// ==========================================

let cartItems = document.getElementById("cart-items");
let cartTotal = document.getElementById("cart-total");

function displayCart() {

    if (cartItems === null) {
        return;
    }

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "0";

        return;
    }

    let cartHTML = cart.map(function(item) {

        return `
            <div class="card mb-3 p-3">

                <div class="row align-items-center">

                    <div class="col-3">
                        <img src="${item.image}"
                             class="img-fluid cart-image"
                             alt="${item.name}">
                    </div>

                    <div class="col-5">

                        <h5>${item.name}</h5>

                        <p>Rs. ${item.price.toLocaleString("en-PK")}</p>

                    </div>

                    <div class="col-2">

                        <input
                            type="number"
                            class="form-control quantity-input"
                            min="1"
                            value="${item.quantity}"
                            data-id="${item.id}">

                    </div>

                    <div class="col-2">

                        <button
                            class="btn btn-danger remove-item"
                            data-id="${item.id}">

                            Remove

                        </button>

                    </div>

                </div>

            </div>
        `;

    });

    cartItems.innerHTML = cartHTML.join("");

    // Calculate total
    let total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);

    cartTotal.textContent = total.toLocaleString("en-PK");

}

// Display cart
displayCart();


// ==========================================
// STEP 4: REMOVE PRODUCTS
// ==========================================

if (cartItems !== null) {

    cartItems.addEventListener("click", function(event) {

        if (event.target.classList.contains("remove-item")) {

            let productId = event.target.getAttribute("data-id");

            cart = cart.filter(function(item) {
                return item.id !== productId;
            });

            saveCart(cart);
            displayCart();
            updateCartCount();

        }

    });


    // ==========================================
    // STEP 5: CHANGE QUANTITY
    // ==========================================

    cartItems.addEventListener("change", function(event) {

        if (event.target.classList.contains("quantity-input")) {

            let productId = event.target.getAttribute("data-id");

            let newQuantity = Number(event.target.value);

            let selectedProduct = cart.find(function(item) {
                return item.id === productId;
            });

            if (newQuantity < 1 || !Number.isInteger(newQuantity)) {

                newQuantity = 1;
                event.target.value = 1;

            }

            selectedProduct.quantity = newQuantity;

            saveCart(cart);
            displayCart();
            updateCartCount();

        }

    });

}


// ==========================================
// STEP 6: CHECKOUT AND PLACE ORDER
// ==========================================

let checkoutForm = document.getElementById("checkout-form");

if (checkoutForm !== null) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get customer information
        let name = document.getElementById("customer-name").value.trim();

        let email = document.getElementById("customer-email").value.trim();

        let phone = document.getElementById("customer-phone").value.trim();

        let address = document.getElementById("customer-address").value.trim();

        let formMessage = document.getElementById("form-message");

        // Check empty fields
        if (!name || !email || !phone || !address) {

            formMessage.textContent = "Please fill in all fields.";
            return;

        }

        // Check empty cart
        if (cart.length === 0) {

            formMessage.textContent = "Your cart is empty.";
            return;

        }

        // Check login
        let token = localStorage.getItem("token");

        if (!token) {

            formMessage.textContent = "Please login before placing your order.";

            return;

        }

        // Calculate total price
        let totalPrice = cart.reduce(function(sum, item) {

            return sum + (item.price * item.quantity);

        }, 0);

        // Send order to backend
        fetch("http://localhost:5000/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },

            body: JSON.stringify({
                products: cart,
                totalPrice: totalPrice
            })

        })

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {

            formMessage.textContent = data.message;

            if (data.order) {

                cart = [];

                saveCart(cart);
                updateCartCount();

                checkoutForm.reset();

            }

        })

        .catch(function(error) {

            console.log("Order Error:", error);

            formMessage.textContent = "Something went wrong.";

        });

    });

}


// ==========================================
// STEP 7: UPDATE CART COUNTER
// ==========================================

updateCartCount();
