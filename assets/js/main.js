const API_URL = "https://dummyjson.com/products";
const productList = document.getElementById("product-list");

async function fetchProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Connection error: ${response.status}`);
    }

    const data = await response.json();
    productList.innerHTML = "";

    data.products?.forEach((product) => {
      const productCard = document.createElement("a");
      productCard.classList.add("product-card");
      productCard.href = `./assets/page/detail.html?id=${product.id}`;

      const discount = document.createElement("span");
      discount.classList.add("discount-badge");
      discount.textContent = `${product.discountPercentage}%`;

      const productStock = document.createElement("span");
      productStock.classList.add("product-stock");
      if (product.stock > 0) {
        productStock.textContent = `${product.stock} items available`;
        productStock.classList.add("in-stock");
      } else {
        productStock.textContent = "Out of stock";
        productStock.classList.add("out-stock");
      }

      const productImg = document.createElement("img");
      productImg.classList.add("product-image");
      productImg.src = product.thumbnail;

      const productInfo = document.createElement("div");
      productInfo.classList.add("product-info");

      const productBrand = document.createElement("span");
      productBrand.classList.add("product-brand");
      productBrand.textContent = product.brand;

      const productTitle = document.createElement("span");
      productTitle.classList.add("product-title");
      productTitle.textContent = product.title;

      const productDesc = document.createElement("p");
      productDesc.classList.add("product-description");
      productDesc.textContent = product.description;

      const productPrice = document.createElement("span");
      productPrice.classList.add("product-price");
      productPrice.textContent = `$${product.price}`;

      productInfo.append(productBrand, productTitle, productDesc, productPrice);
      productCard.append(discount, productStock, productImg, productInfo);
      productList.appendChild(productCard);
    });
  } catch (error) {
    console.error("An error occurred", error);
  }
}

document.addEventListener("DOMContentLoaded", fetchProducts);
