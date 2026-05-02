function showItems(category){

let box = document.getElementById("foodContainer");
box.innerHTML = "";

foodData[category].forEach(item => {

box.innerHTML += `
<div class="card">
<img src="${item.image}" alt="">
<h3>${item.name}</h3>
<p>₹${item.price}</p>
<button>Add to Cart</button>
</div>
`;

});

}

showItems("snacks");