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
            const name = p.name || p?.fields?.name || "Unamed Product";
            console.log(`[then] ${i + 1}. ${name}`);
        });
    })
        .catch((err) => {
            consoleerror('Fetch error:', err?.message || err);
        });
    }
// Run Step 3
    fetchProductsThen();

// Step 4
async function fetchProductsAsync() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error (`HTTP ${res.status}`);
        const data = await res.json(); 

        displayProducts(data);
    } catch (err) {
        handleError(err);
    }
}

//placeholder so code runs with no errors
function displayProducts(products) {
    console.log(`[async] received products:` , Array.isArray(products) ? products.length : 0);
}

// reusable error handler
function handleError(error) {
    console.error (`An error occured:`, error?.message || error )
}
fetchProductsAsync(); 
// Code goes here