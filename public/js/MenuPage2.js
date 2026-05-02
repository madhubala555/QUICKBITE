const foodData = {

snacks:[
{name:"French Fries",price:60,image:"https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400"},
{name:"Paneer Roll",price:80,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"}
],

hot:[
{name:"Tea",price:20,image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"}
],

shakes:[
{name:"Chocolate Shake",price:90,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"}
],

cool:[
{name:"Cold Coffee",price:70,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400"}
],

mocktails:[
{name:"Blue Lagoon",price:120,image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400"}
],

burgers:[
{name:"Veg Burger",price:70,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"}
],

sandwich:[
{name:"Veg Sandwich",price:60,image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400"}
],

maggi:[
{name:"Plain Maggi",price:40,image:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400"}
],

parantha:[
{name:"Aloo Parantha",price:50,image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400"}
],

pudding:[
{name:"Chocolate Pudding",price:90,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400"}
],

south:[
{name:"Dosa",price:70,image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400"}
],

chinese:[
{name:"Noodles",price:90,image:"https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400"}
],

foodie:[
{name:"Pizza",price:150,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"}
],

samosa:[
{name:"Classic Samosa",price:20,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"}
]

};

let cart = [];
let currentCategory = "snacks";

function showItems(category){

currentCategory = category;
let box = document.getElementById("foodContainer");
box.innerHTML = "";

foodData[category].forEach(item=>{

let found = cart.find(data => data.name === item.name);
let qty = found ? found.qty : 0;

box.innerHTML += `
<div class="card">
<img src="${item.image}">
<h3>${item.name}</h3>
<p>₹${item.price}</p>

<div class="cart-controls">

${qty===0 ?

`<button onclick="addToCart('${item.name}',${item.price})">Add To Cart</button>`

:

`
<button class="qty-btn" onclick="minusQty('${item.name}')">-</button>
<span class="qty-num">${qty}</span>
<button class="qty-btn" onclick="plusQty('${item.name}')">+</button>
`
}

</div>
</div>
`;

});

}

function addToCart(name,price){

let found = cart.find(item => item.name === name);

if(found){
found.qty++;
}else{
cart.push({name,price,qty:1});
}

updateCart();
showItems(currentCategory);
}

function plusQty(name){

let found = cart.find(item => item.name === name);
found.qty++;

updateCart();
showItems(currentCategory);
}

function minusQty(name){

let index = cart.findIndex(item => item.name === name);

if(cart[index].qty > 1){
cart[index].qty--;
}else{
cart.splice(index,1);
}

updateCart();
showItems(currentCategory);
}

function updateCart(){

let count = 0;
let total = 0;
let box = document.getElementById("cartItems");

box.innerHTML = "";

cart.forEach(item=>{

count += item.qty;
total += item.qty * item.price;

box.innerHTML += `
<div class="cart-item">
<span>${item.name} x ${item.qty}</span>
<span>₹${item.qty * item.price}</span>
</div>
`;

});

document.getElementById("cartCount").innerText = count;
document.getElementById("totalPrice").innerText = total;
}

function openCart(){
document.getElementById("cartBox").style.right="0";
}

function closeCart(){
document.getElementById("cartBox").style.right="-420px";
}

function checkout(){

if(cart.length===0){
alert("Cart Empty");
return;
}

// Store the dynamic cart data into localStorage so Payment page can read the total
localStorage.setItem("cart", JSON.stringify(cart));

// Redirect to payment page
window.location.href = "Payment.html";
}

showItems("snacks");