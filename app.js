import { products } from "./product.js";

const num_items_in_cart = document.querySelector('.js-num-items-in-cart');
let productsHTML = "";
let timeout = 0;

products.forEach((product) => {
    productsHTML += `
      <div class="products">
        <img src="${product.image}" class="images">
        <div class="about-image">
            <p>${product.name}</p>
            <p>${product.rating}</p>
            <p><b>${product.price}</b></p>
            <select name="" id="" class="select-option">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
        </select><br>
        <div class="added js-added"></div><br>
        <button
            class="add-to-cart js-add-to-cart"
            product-id= ${product.key}>
            Add to Cart
        </button>
        </div>
    </div>
    `
    document.querySelector('.body-items').innerHTML = productsHTML
});

const add_to_cart = document.querySelectorAll('.js-add-to-cart');
const added = document.querySelector('.js-added');

add_to_cart.forEach((button) => {
    button.addEventListener("click", (event) => {
        const id = event.currentTarget.getAttribute("product-id");
        const product = products.find((product) => String(product.key) === id);
        added.textContent = "Added"
         setTimeout(() => {
            added.remove()
         }, 3000);
        if (product) {
            
            console.log(`${product.image} added to cart`);
        } else {
            console.log("Product added to cart");
        }
    });
}); 
