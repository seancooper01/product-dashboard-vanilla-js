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
// Code goes here