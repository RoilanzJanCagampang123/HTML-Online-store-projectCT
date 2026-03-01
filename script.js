let selectedName="";
let selectedPrice=0;

function selectProduct(name,price){
selectedName=name;
selectedPrice=price;
alert(name+" selected");
}

function checkout(){

let name=document.getElementById("name").value;

if(name==""){
alert("Enter your name");
return;
}

document.getElementById("shop").style.display="none";
document.getElementById("checkoutPage").style.display="block";

document.getElementById("product").innerText="Product: "+selectedName;
document.getElementById("price").innerText="Price: ₱"+selectedPrice;
document.getElementById("customer").innerText="Customer: "+name;
}

function confirmOrder(){
alert("Order successful (FAKE CHECKOUT)");
location.reload();
}

function goBack(){
document.getElementById("shop").style.display="block";
document.getElementById("checkoutPage").style.display="none";
}