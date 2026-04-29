let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
}


function displayCart(){
    let cartDiv = document.getElementById("cart-items");
    let total = 0;

    cartDiv.innerHTML = "";

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button></p>
        `;
        total += item.price;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
let productsList = [
    "Lipstick", "Foundation", "Face Cream",
    "Heels", "Slippers", "Sneakers",
    "Dress", "Kurti", "Party Dress",
    "Necklace", "Earrings", "Bangles"
];

function showSuggestions(value) {
    let suggestionBox = document.getElementById("suggestions");

    suggestionBox.innerHTML = "";

    if (value.length === 0) {
        suggestionBox.style.display = "none";
        return;
    }

    let filtered = productsList.filter(product =>
        product.toLowerCase().includes(value.toLowerCase())
    );

    filtered.forEach(item => {
        let div = document.createElement("div");
        div.classList.add("suggestion-item");
        div.innerText = item;

        div.onclick = function() {
            document.getElementById("search").value = item;
            suggestionBox.style.display = "none";
        };

        suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = "block";
}
document.addEventListener("click", function(e) {
    if (!e.target.closest(".search-box")) {
        document.getElementById("suggestions").style.display = "none";
    }
});
let products = [
    {name: "Lipstick", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa", link: "cosmetics.html"},
    {name: "Foundation", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348", link: "cosmetics.html"},
    {name: "Heels", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2", link: "footwear.html"},
    {name: "Sneakers", image: "https://images.unsplash.com/photo-1519741497674-611481863552", link: "footwear.html"},
    {name: "Dress", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38", link: "dresses.html"},
    {name: "Kurti", image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03", link: "dresses.html"},
    {name: "Necklace", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338", link: "jewellery.html"},
    {name: "Earrings", image: "https://images.unsplash.com/photo-1588449668365-d15e397f6787", link: "jewellery.html"}
];

function showSuggestions(value) {
    let box = document.getElementById("suggestions");
    box.innerHTML = "";

    if (value.length === 0) {
        box.style.display = "none";
        return;
    }

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(value.toLowerCase())
    );

    filtered.forEach(p => {
        let div = document.createElement("div");
        div.classList.add("suggestion-item");

        div.innerHTML = `
            <img src="${p.image}">
            <span>${p.name}</span>
        `;

        div.onclick = function() {
            window.location.href = p.link;
        };

        box.appendChild(div);
    });

    box.style.display = "block";
}

/* Hide when clicking outside */
document.addEventListener("click", function(e) {
    if (!e.target.closest(".search-box")) {
        document.getElementById("suggestions").style.display = "none";
    }
});
function showBrand(brand) {

    let productsDiv = document.getElementById("products");
    productsDiv.innerHTML = "";

    let data = {
        lakme: [
            {
                name: "Lakme Lipstick",
                price: 300,
                image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
            },
            {
                name: "Lakme Foundation",
                price: 500,
                image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348"
            }
        ],

        maybelline: [
            {
                name: "Mascara",
                price: 450,
                image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/7aed9e47-6c41-4a9e-bb76-087cfe5b731b.png?bg_token=color.background.quaternary" 
            },
            {
                name: "Lip Balm",
                price: 200,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGOD85H0H5ihwHNk0dwnOvCqpITqoB6MTCFA&s"
            }
        ],

        nykaa: [
            {
                name: "Nail Polish",
                price: 150,
                image: "https://images.unsplash.com/photo-1604654894610-df63bc536371"
            },
            {
                name: "Kajal",
                price: 250,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLkeNLhVCABGrnfBc-mbwACXAv5jEu7tRgUw&s"
            }
        ]
    };

    data[brand].forEach(item => {
        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${item.image}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
        `;

        productsDiv.appendChild(div);
    });
}
function showDressBrand(brand) {

    let banner = document.getElementById("dress-banner");
    let productsDiv = document.getElementById("dress-products");

    productsDiv.innerHTML = "";

    let data = {
        zara: {
            banner: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
            items: [
                {name: "Zara Dress", price: 2000, image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"}
            ]
        },
        hm: {
            banner: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03",
            items: [
                {name: "H&M Kurti", price: 1500, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"}
            ]
        }
    };

    banner.style.backgroundImage = `url(${data[brand].banner})`;

    data[brand].items.forEach(item => {
        productsDiv.innerHTML += `
            <div class="card">
                <img src="${item.image}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>
        `;
    });
}