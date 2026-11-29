//navabar starts here

const menuBtn=document.querySelector(".menu-btn");
const ul=document.querySelector(".ul-style");
const nav=document.querySelector(".nav-class");

menuBtn.addEventListener("click",()=>{
nav.classList.toggle("active");

})
//navbar ends here

//hero section starts here

const shopBtn=document.querySelector(".btn");
shopBtn.addEventListener("click",()=>{
     window.location.href="product.html";
})



//hero section ends here

 // category section starts here 


const cards=document.querySelectorAll(".category-card");


 cards.forEach((card)=>{
    card.addEventListener("click",()=>{
         const selectedCategory=card.dataset.category;
        
         window.location.href=`product.html?category=${selectedCategory}`;
    });
   });

   //category section ends here

   //popular section starts here

   let homeProducts=[];
const productContainer=document.querySelector(".product-container");



//fetch api


 fetch("https://dummyjson.com/products?limit=0")
 .then((res)=>res.json())
 .then((data)=>{
homeProducts=data.products;



 //  create heartIcon Function

// function heartIconFunction(){
 
// const heartIcons = document.querySelectorAll(".heart-icon");
// heartIcons.forEach((heartIcon)=>{
//   heartIcon.addEventListener("click", () => {
//     heartIcon.classList.toggle("liked");
//     heartIcon.classList.toggle("far");
//     heartIcon.classList.toggle("fas");
// });
// }) 
// }


const allCategories = [
  "smartphones", "laptops", "tablets", "mens-watches",
  "mobile-accessories", "computer-accessories", "audio"
];

const popularFilteredProducts=homeProducts.filter((product)=>{
     return allCategories.includes(product.category) && product.rating>=4.5
}).slice(0,5);

popularFilteredProducts.map((product)=>{
productContainer.innerHTML+=
                            ` <div class="product-card card"  data-id="${product.id}">
                              
           <div class="layout">
           <div class="left">
            <i class=" heart-icon far fa-heart"></i>
               <img src="${product.thumbnail}"
                    alt="${product.title}" />
                    <h3>${product.title}</h3>
                   <h4>$${product.price}</h4>
                     <p>⭐ ${product.rating}</p>
                    <button class="btn btn1">Add to Cart</button>
                    <button class="btn btn2">Details</button>
                     </div>
                     <div class="right">
                   
                    <div class="details-container">
                    <div class="quantity-div">
                    <label>quantity</label>
                    <input class="input" type="number" min="1" value="1">
                    </div>
                    <p class="paratext">TotalPrice:</p>
                   </div>
                    </div>
                               </div>`
    heartIconFunction(); 

})
 

// Heart Icon Function
function heartIconFunction() {
  const heartIcons = document.querySelectorAll(".heart-icon");

  let wishlistIcons =
    JSON.parse(localStorage.getItem("wishlistIcons")) || [];

  heartIcons.forEach((heartIcon) => {

    const productCard = heartIcon.closest(".product-card");
    const productId = productCard.dataset.id;

    if (wishlistIcons.includes(productId)) {
      heartIcon.classList.remove("far");
      heartIcon.classList.add("fas", "liked");
    }

    heartIcon.addEventListener("click", () => {

      heartIcon.classList.toggle("liked");
      heartIcon.classList.toggle("far");
      heartIcon.classList.toggle("fas");

      if (heartIcon.classList.contains("liked")) {

        wishlistIcons.push(productId);

      } else {

        wishlistIcons = wishlistIcons.filter(
          (id) => id !== productId
        );

      }

      localStorage.setItem(
        "wishlistIcons",
        JSON.stringify(wishlistIcons)
      );

      updateHeartCount();

    });
  });

  updateHeartCount();
}

function updateHeartCount() {

  const heartCount = document.querySelector(".heart-count");

  const wishlistIcons =
    JSON.parse(localStorage.getItem("wishlistIcons")) || [];

  heartCount.textContent = wishlistIcons.length;

}


const heartContainer = document.querySelector(".heart-container");
const navHeart = document.querySelector(".nav-heart");

navHeart.addEventListener("click", () => {

  heartContainer.classList.toggle("display");

  heartContainer.innerHTML = "";

  const wishlistIcons =
    JSON.parse(localStorage.getItem("wishlistIcons")) || [];

  wishlistIcons.forEach((id) => {

    const product = homeProducts.find(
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

 //details product informations

  const detailsBtns=document.querySelectorAll(".btn2");
  
 
  detailsBtns.forEach((btn)=>{
   btn.addEventListener("click",(event)=>{
    const clickedCard=event.target.closest(".product-card");
  const productId=clickedCard.dataset.id;

  const selectedProduct=homeProducts.find((product)=>{
     return product.id==productId;
  });

   clickedCard.classList.toggle("expand-height");
 

 const detailsContainer=clickedCard.querySelector(".details-container");
    
       detailsContainer.classList.toggle("show");
       const quantityInput=clickedCard.querySelector(".input");

       quantityInput.addEventListener("input",()=>{

      const totalText=clickedCard.querySelector(".paratext");
      const inputValue=Number(quantityInput.value);
      const totalPrice=selectedProduct.price * inputValue

      totalText.innerHTML=`TotalPrice:$${totalPrice}`
       })
      
     
  
     });
   });



// Add to Cart Button

const cartBtns = document.querySelectorAll(".btn1");

cartBtns.forEach((btn) => {

    btn.addEventListener("click", (event) => {


        const clickedCard=event.target.closest(".product-card");
        const productId = Number(clickedCard.dataset.id);

      
        let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];

      
        const selectedProduct = homeProducts.find( (item)=> 
          item.id === productId
        );

      
        const existingProduct = cartProducts.find( (item)=>
           item.id === productId
        );

        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cartProducts.push({
                ...selectedProduct,
                quantity: 1
            });

        }

       
        localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

        btn.textContent = "Added to Cart";
updateCartCount();
    });

  });

function updateCartCount() {

  const cartCount = document.querySelector(".cart-count");

  const cartProducts =
    JSON.parse(localStorage.getItem("cartProducts")) || [];

  cartCount.textContent = cartProducts.length;


}

updateCartCount();
 
 });

 //popular section ends here