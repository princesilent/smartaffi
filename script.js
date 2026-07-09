const products = [
{
name:"Apple AirPods Pro",
price:"$249",
image:"https://via.placeholder.com/300x200?text=AirPods+Pro",
link:"https://www.amazon.com/"
},
{
name:"Samsung Galaxy Watch",
price:"$199",
image:"https://via.placeholder.com/300x200?text=Galaxy+Watch",
link:"https://www.amazon.com/"
},
{
name:"Sony WH-1000XM5",
price:"$399",
image:"https://via.placeholder.com/300x200?text=Sony+XM5",
link:"https://www.amazon.com/"
}
];

const productContainer = document.getElementById("products");

function showProducts(list){
productContainer.innerHTML="";

list.forEach(product=>{

productContainer.innerHTML += `
<div class="card">
<img src="${product.image}">
<h3>${product.name}</h3>
<p>${product.price}</p>
<a class="buy-btn" href="${product.link}" target="_blank">
Buy on Amazon
</a>
</div>
`;

});
}

showProducts(products);

document.getElementById("search").addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const filtered=products.filter(product=>

product.name.toLowerCase().includes(value)

);

showProducts(filtered);

});

const darkBtn=document.getElementById("darkBtn");

darkBtn.onclick=()=>{

document.body.classList.toggle("dark");

};
