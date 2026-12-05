let age = Number(prompt("Welcome to CaféLuxe Hub! How old are you?"));

if (age >= 18) {
    alert("Welcome to CaféLuxe Hub! You can continue.");
} else {
    document.body.innerHTML=`<h1> Unauthorized: Access Denied </h1>
    <p>you are too young</p>`;
}
document.getElementById("heading").textContent= "☕CaféLuxe"; 


const menuOpenButton = document.querySelector("#menu-open-button");
menuOpenButton.addEventListener("click",() => {
    document.body.classList.toggle("show-mobile-menu");
}
);

const menuCloseButton = document.querySelector("#menu-close-button");
menuCloseButton.addEventListener("click",() => {
    document.body.classList.toggle("show-mobile-menu");
}
);


let cart = [];
const cartList = document.querySelector("#cart-list");
const cartCount = document.querySelector("#cart-count");
const totalDisplay = document.querySelector("#total");

const addToCartButton = document.querySelectorAll(".add-to-cart");

