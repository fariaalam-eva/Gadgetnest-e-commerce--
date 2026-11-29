

let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];



const cartContainer = document.querySelector(".cart-container");

const totalPrice = document.querySelector("#total-price");

const checkoutBtn = document.querySelector("#checkout-btn");



function displayCart() {

    cartContainer.innerHTML = "";

    if (cartProducts.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty!</p>";

        calculateTotal();

        return;
    }

    cartProducts.forEach((product) => {

        cartContainer.innerHTML += `

            <div class="cart-item">

                <img src="${product.thumbnail}" alt="${product.title}">

                <div class="cart-details">

                    <h3>${product.title}</h3>

                    <p>Price: $${product.price}</p>

                    <div class="quantity-div">

                        <button class="decrease-btn" data-id="${product.id}">-</button>

                        <span>${product.quantity}</span>

                        <button class="increase-btn" data-id="${product.id}">+</button>

                    </div>

                    <button class="remove-btn" data-id="${product.id}">
                        Remove
                    </button>

                </div>
                
                <p>
                    Subtotal: $${(product.price * product.quantity).toFixed(2)}
                </p>

            </div>

        `;

    });

    calculateTotal();

}


// Calculate Total Price

function calculateTotal() {

    let total = 0;

    cartProducts.forEach((product) => {

        total += product.price * product.quantity;

    });

    totalPrice.textContent = total.toFixed(2);

}



cartContainer.addEventListener("click", (event) => {

    const productId = Number(event.target.dataset.id);


    const selectedProduct = cartProducts.find(
        (product) => product.id === productId
    );


    

    if (event.target.classList.contains("increase-btn")) {

        selectedProduct.quantity++;

    }


    

    if (event.target.classList.contains("decrease-btn")) {

        if (selectedProduct.quantity > 1) {

            selectedProduct.quantity--;

        }

    }


    // Remove Product

    if (event.target.classList.contains("remove-btn")) {

        cartProducts = cartProducts.filter(
            (product) => product.id !== productId
        );

    }



    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));


    // Update Cart Display

    displayCart();

});


// Checkout Button

checkoutBtn.addEventListener("click", () => {

    if (cartProducts.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("Your order has been placed successfully!");

});




displayCart();


//cart count

function updateCartCount() {

  const cartCount = document.querySelector(".cart-count");

  const cartProducts =
    JSON.parse(localStorage.getItem("cartProducts")) || [];

  cartCount.textContent = cartProducts.length;


}

updateCartCount();
 
 //hearticon count

function updateHeartCount() {

  const heartCount = document.querySelector(".heart-count");

  const wishlistIcons =
    JSON.parse(localStorage.getItem("wishlistIcons")) || [];

  heartCount.textContent = wishlistIcons.length;

}
updateHeartCount();


//showing wishlist products

 fetch("https://dummyjson.com/products?limit=0")
 .then((res)=>res.json())
 .then((productData)=>{
 allProducts=productData.products;


const heartContainer = document.querySelector(".heart-container");
const navHeart = document.querySelector(".nav-heart");

navHeart.addEventListener("click", () => {

  heartContainer.classList.toggle("display");

  heartContainer.innerHTML = "";

  const wishlistIcons =
    JSON.parse(localStorage.getItem("wishlistIcons")) || [];

  wishlistIcons.forEach((id) => {

    const product = allProducts.find(
      (item) => item.id == id
    );

    if (product) {

      heartContainer.innerHTML += `
      
        <div class="product-card" data-id="${product.id}">

          <i class="heart-icon fas fa-heart liked"></i>

          <img src="${product.thumbnail}" />

          <h3>${product.title}</h3>

          <h4>$${product.price}</h4>

          <button class="btn btn1">
            Add to Cart
          </button>

        </div>
      
      `;

    }

  });

});

 });