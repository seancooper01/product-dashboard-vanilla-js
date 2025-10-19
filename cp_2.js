// Coding Project 2

// Step 3
const API_URL = 'https://www.course-api.com/javascript-store-products';

function fetchProductsThen() {
    fetch(API_URL) 
    .then((res) => {
        if (!res.ok) throw new Error (`HTTP ${res.status}`);
        return res.json(); 
    })
    .then((data) => {
        data.forEach((p, i) => {
            const name = p.name || p?.fields?.name || "Unnamed Product";
            console.log(`[then] ${i + 1}. ${name}`);
        });
    })
        .catch((err) => {
            console.error('Fetch error:', err?.message || err);
        });
    }

// Step 4
async function fetchProductsAsync() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error (`HTTP ${res.status}`);
        const data = await res.json(); 

        displayProducts(data);
    } catch (error) {
        handleError(error);
    }
}

// //placeholder so code runs with no errors
// function displayProducts(products) {
//     console.log(`[async] received products:` , Array.isArray(products) ? products.length : 0);
// }

// reusable error handler - step 6
function handleError(error) {
    console.log (`An error occured:`, error?.message || error )
}


// Step 5
// Render products 
function displayProducts(products) {
    const container = document.getElementById('product-container');
    if (!container) return;

    container.textContent = '' //clear exisiting 

    if (!products || products.length === 0) {
        const msg = document.createElement('p');
        msg.textContent = "No products found.";
        container.appendChild(msg);
        return;
    } //if no products came back 


// First 5
const firstFive = products.slice(0, 5);
firstFive.forEach((product) => {
    const name = product.name || product?.fields?.name || "Unnamed Product";
    const priceRaw = product.price ?? product?.fields?.price ?? 0; 
    const price = `$${((priceRaw > 1000) ? priceRaw / 100 : priceRaw).toFixed(2)}`;

    const image = 
    product?.image?.url ||
    product?.fields?.image?.[0]?.thumbnails?.large?.url || 'https://via.placeholder.com/600x400?text=No+Image'

// Product Cards
const card = document.createElement('article');
card.className = "product-card";

const img = document.createElement('img');
img.src = image;
img.alt = name;
img.className = 'product-media';

const info = document.createElement('div');
info.className = "product-info";


const title = document.createElement('h3');
title.textContent = name;
title.className = 'product-title';

const priceTag = document.createElement('p');
priceTag.textContent = price; 
priceTag.className = 'product-price';

// Structure
info.appendChild(title);
info.appendChild(priceTag);
card.appendChild(img);
card.appendChild(info);
container.appendChild(card);
});
}

// Step 7
fetchProductsThen();
fetchProductsAsync();
// Code goes here