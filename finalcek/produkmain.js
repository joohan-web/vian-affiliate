const products = [

{
name:"Powerbank 20000mAh Fast Charging",
img:"img/powerbank.jpg",
desc:"Powerbank kapasitas besar fast charging",
rating:"⭐⭐⭐⭐",
shopee:"#",
tiktok:"#"
},

{
name:"Smartwatch AMOLED Sport",
img:"img/smartwatch.jpg",
desc:"Smartwatch dengan fitur kesehatan lengkap",
rating:"⭐⭐⭐⭐",
shopee:"#",
tiktok:"#"
}

];

function loadProducts(){

const list=document.getElementById("productList");
const home=document.getElementById("homeProducts");

if(list){

products.forEach(p=>{

list.innerHTML+=createCard(p);

});

}

if(home){

products.slice(0,4).forEach(p=>{

home.innerHTML+=createCard(p);

});

}

}

function createCard(p){

return `

<div class="productCard">

<img src="${p.img}">

<h3>${p.name}</h3>

<p>${p.desc}</p>

<p>${p.rating}</p>

<div class="priceBtn" onclick="showBuy('${p.shopee}','${p.tiktok}')">
Cek Harga
</div>

</div>

`

}

function showBuy(shopee,tiktok){

let pilih = confirm("OK = Shopee | Cancel = TikTok Shop")

if(pilih){

window.open(shopee)

}else{

window.open(tiktok)

}

}

loadProducts()