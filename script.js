
const ACCESS_KEY = "ce8dfGUjFDNyDN7HarlirhVoy3cB3Gk42DlLiRqeAqw"; 

// ====== DOM Elements ======
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

const xhrBtn = document.getElementById("xhrBtn");
const fetchBtn = document.getElementById("fetchBtn");
const asyncBtn = document.getElementById("asyncBtn");


// ====== Render Images ======
function displayImages(images) {
    resultsDiv.innerHTML = "";
    images.forEach(img => {
        const imgElement = document.createElement("img");
        imgElement.src = img.urls.small;
        resultsDiv.appendChild(imgElement);
    });
}


// ====== 1) XMLHttpRequest Method ======
xhrBtn.addEventListener("click", () => {
    const query = searchInput.value;
    const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${ACCESS_KEY}`;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function() {
        const data = JSON.parse(xhr.responseText);
        displayImages(data.results);
    };
    xhr.send();
});


// ====== 2) Fetch using Promises ======
fetchBtn.addEventListener("click", () => {
    const query = searchInput.value;
    const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${ACCESS_KEY}`;

    fetch(url)
        .then(response => response.json())
        .then(data => displayImages(data.results))
        .catch(err => console.log(err));
});


// ====== 3) Fetch using async/await ======
asyncBtn.addEventListener("click", async () => {
    const query = searchInput.value;
    const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${ACCESS_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        displayImages(data.results);
    } catch (error) {
        console.log(error);
    }
});
