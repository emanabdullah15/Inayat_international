// Product Data
const products = {
  1: {
    img: "img/5.jpg",
    title: "Product 1",
    details: ["Weight: 178 gsm", "Size: M / L / XL", "Material: 100% Cotton"]
  },
  2: {
    img: "img/5.jpg",
    title: "Product 2",
    details: ["Weight: 220 gsm", "Size: Free Size", "Material: Polyester Blend"]
  },
  3: {
    img: "img/5.jpg",
    title: "Product 3",
    details: ["Weight: 200 gsm", "Size: S / M / L", "Material: Linen"]
  }
};

let currentProduct = 1;

// Open modal with product details
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", function () {
    currentProduct = parseInt(this.dataset.product);
    loadProduct(currentProduct);
  });
});

function loadProduct(id) {
  document.getElementById("modalImage").src = products[id].img;
  document.getElementById("modalTitle").innerText = products[id].title;
  document.getElementById("modalDetails").innerHTML =
    products[id].details.map(d => `<li>${d}</li>`).join("");
  document.getElementById("downloadLink").href = products[id].img;
}

// Next & Prev
document.getElementById("nextBtn").addEventListener("click", function () {
  currentProduct = currentProduct < Object.keys(products).length ? currentProduct + 1 : 1;
  loadProduct(currentProduct);
});
document.getElementById("prevBtn").addEventListener("click", function () {
  currentProduct = currentProduct > 1 ? currentProduct - 1 : Object.keys(products).length;
  loadProduct(currentProduct);
});

// Copy Link
document.getElementById("copyLink").addEventListener("click", function (e) {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href);
  alert("Link copied to clipboard!");
});