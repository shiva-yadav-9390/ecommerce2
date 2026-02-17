let products = [];
let cart = [];
let total = 0;

function addProduct() {
    let name = document.getElementById("productName").value;
    let price = parseFloat(document.getElementById("productPrice").value);

    if (name === "" || isNaN(price)) {
        alert("Please enter valid product details");
        return;
    }

    let product = {
        id: Date.now(),
        name: name,
        price: price
    };

    products.push(product);
    displayProducts();

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
}

function displayProducts() {
    let productList = document.getElementById("productList");
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-item">
                ${product.name} - ₹${product.price}
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    let product = products.find(p => p.id === id);
    cart.push(product);
    total += product.price;
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cartList");
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <div class="cart-item">
                ${item.name} - ₹${item.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    displayCart();
}

function checkout() {
    alert("Order placed successfully!\nTotal Amount: ₹" + total);
    cart = [];
    total = 0;
    displayCart();
}
