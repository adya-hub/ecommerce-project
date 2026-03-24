let cart = []

function addToCart(product){
    cart.push(product)
    alert(product.name + " added to cart")
}

function showCart(){
    console.log(cart)
}

function login(){
    let username = document.getElementById("user").value

    fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username: username})
    })
}

function searchProduct(){
    let keyword = document.getElementById("search").value
    // filter logic later
}

// fetch products from backend
fetch("/products")
.then(res => res.json())
.then(data => {
    console.log(data)
})