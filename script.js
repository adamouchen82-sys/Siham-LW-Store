const products = [

{
name:"خاتم ذهبي | Bague Dorée",
price:120,
image:"images/ring.jpg"
},

{
name:"سوار فاخر | Bracelet Luxe",
price:90,
image:"images/bracelet.jpg"
},

{
name:"ساعة نسائية | Montre Femme",
price:250,
image:"images/watch.jpg"
},

{
name:"حقيبة صغيرة | Sac Élégant",
price:180,
image:"images/bag.jpg"
}

];


let cart=[];


const productBox=document.getElementById("products");


function displayProducts(list){

productBox.innerHTML="";


list.forEach((p,index)=>{

productBox.innerHTML += `

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>${p.price} DH</p>

<button onclick="addCart(${index})">
Ajouter au panier
</button>

</div>

`;

});

}


displayProducts(products);



function addCart(index){

cart.push(products[index]);

showCart();

}



function showCart(){

let box=document.getElementById("cart-items");

box.innerHTML="";

let total=0;


cart.forEach((item)=>{


total+=item.price;


box.innerHTML +=`

<div class="cart-item">

<span>${item.name}</span>

<span>${item.price} DH</span>

</div>

`;

});


document.getElementById("total").innerHTML=total;

}




document.getElementById("search").addEventListener("input",function(){

let value=this.value.toLowerCase();


let result=products.filter(p=>
p.name.toLowerCase().includes(value)
);


displayProducts(result);


});




function orderWhatsApp(){


let message="طلب جديد من Siham LW:%0A%0A";


cart.forEach(item=>{

message+=
"- "+item.name+" : "+item.price+" DH%0A";

});


message+="%0Aالمجموع: "+document.getElementById("total").innerHTML+" DH";


window.open(
"https://wa.me/212666551122?text="+message
);


}