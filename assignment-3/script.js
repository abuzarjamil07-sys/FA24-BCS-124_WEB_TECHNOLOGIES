
// ==========================================
// STEP 1: GET CART DATA
// ==========================================

// Get saved cart from browser storage
function getCart() {
    let savedCart = localStorage.getItem("russetCart");

    if (savedCart === null) {
        return [];
    }

    return JSON.parse(savedCart);
}


// Save cart in browser storage
function saveCart(cart) {
    localStorage.setItem("russetCart", JSON.stringify(cart));
}


// Our cart array
let cart = getCart();


// Update cart number in navbar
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
// STEP 2: LOAD PRODUCTS ON HOME PAGE
// ==========================================

let productList = document.getElementById("product-list");

if (productList !== null) {

    fetch("products.json")

        .then(function(response) {
            return response.json();
        })

        .then(function(products) {

            // Create HTML for every product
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
                                    data-id="${product.id}">

                                    Add to Cart

                                </button>

                            </div>
                        </div>

                    </div>
                `;

            });


            // Display all product cards
            productList.innerHTML = productHTML.join("");


            // Find all Add to Cart buttons
            let addButtons = document.querySelectorAll(".add-to-cart");


            // Add click event to every button
            addButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    let productId = Number(button.getAttribute("data-id"));

                    // Find the selected product
                    let selectedProduct = products.find(function(product) {
                        return product.id === productId;
                    });


                    // Check whether product already exists in cart
                    let existingProduct = cart.find(function(item) {
                        return item.id === productId;
                    });


                    if (existingProduct !== undefined) {

                        // Increase quantity
                        existingProduct.quantity++;

                    } else {

                        // Add new product with quantity 1
                        cart.push({
                            id: selectedProduct.id,
                            name: selectedProduct.name,
                            price: selectedProduct.price,
                            image: selectedProduct.image,
                            quantity: 1
                        });

                    }


                    // Save cart
                    saveCart(cart);

                    // Update navbar counter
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
// STEP 3: DISPLAY CART PAGE
// ==========================================

let cartItems = document.getElementById("cart-items");
let cartTotal = document.getElementById("cart-total");


function displayCart() {

    if (cartItems === null) {
        return;
    }


    // Show message if cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "0";

        return;
    }


    // Create HTML for cart products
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


    // Display cart products
    cartItems.innerHTML = cartHTML.join("");


    // Calculate total using reduce()
    let total = cart.reduce(function(sum, item) {

        return sum + (item.price * item.quantity);

    }, 0);


    // Display total
    cartTotal.textContent = total.toLocaleString("en-PK");

}


// Display cart when cart page opens
displayCart();


// ==========================================
// STEP 4: REMOVE PRODUCTS FROM CART
// ==========================================

if (cartItems !== null) {

    cartItems.addEventListener("click", function(event) {

        if (event.target.classList.contains("remove-item")) {

            let productId = Number(event.target.getAttribute("data-id"));


            // Keep every product except the selected one
            cart = cart.filter(function(item) {
                return item.id !== productId;
            });


            // Save updated cart
            saveCart(cart);

            // Update page
            displayCart();

            updateCartCount();

        }

    });


    // ==========================================
    // STEP 5: CHANGE PRODUCT QUANTITY
    // ==========================================

    cartItems.addEventListener("change", function(event) {

        if (event.target.classList.contains("quantity-input")) {

            let productId = Number(event.target.getAttribute("data-id"));

            let newQuantity = Number(event.target.value);


            // Find the selected product
            let selectedProduct = cart.find(function(item) {
                return item.id === productId;
            });


            if (newQuantity < 1 || !Number.isInteger(newQuantity)) {

                newQuantity = 1;
                event.target.value = 1;

            }


            // Update quantity
            selectedProduct.quantity = newQuantity;


            // Save and refresh cart
            saveCart(cart);

            displayCart();

            updateCartCount();

        }

    });

}


// ==========================================
// STEP 6: CHECKOUT FORM VALIDATION
// ==========================================

let checkoutForm = document.getElementById("checkout-form");


if (checkoutForm !== null) {

    checkoutForm.addEventListener("submit", function(event) {

        // Stop normal form submission
        event.preventDefault();


        let name = document.getElementById("customer-name").value.trim();

        let email = document.getElementById("customer-email").value.trim();

        let phone = document.getElementById("customer-phone").value.trim();

        let address = document.getElementById("customer-address").value.trim();


        // Regex patterns
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let phonePattern = /^03[0-9]{9}$/;


        // Find error message areas
        let emailError = document.getElementById("email-error");

        let phoneError = document.getElementById("phone-error");

        let formMessage = document.getElementById("form-message");


        // Clear old errors
        emailError.textContent = "";

        phoneError.textContent = "";

        formMessage.textContent = "";


        // Check required fields
        if (name === "" || email === "" || phone === "" || address === "") {

            formMessage.textContent = "Please fill in all fields.";

            return;
        }


        // Check email format
        if (!emailPattern.test(email)) {

            emailError.textContent = "Please enter a valid email address.";

            return;
        }


        // Check phone format
        if (!phonePattern.test(phone)) {

            phoneError.textContent = "Enter a Pakistani number like 03001234567.";

            return;
        }


        // Check whether cart is empty
        if (cart.length === 0) {

            formMessage.textContent = "Your cart is empty.";

            return;
        }


        // Successful checkout demonstration
        formMessage.textContent = "Your order has been submitted successfully!";


        // Clear cart after successful checkout
        cart = [];

        saveCart(cart);

        updateCartCount();

        checkoutForm.reset();

    });

}


// ==========================================
// STEP 7: UPDATE CART COUNTER
// ==========================================

updateCartCount();
