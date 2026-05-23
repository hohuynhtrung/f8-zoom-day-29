const API_URL = `https://dummyjson.com/products/`;
const productDetail = document.getElementById("product-detail");

function escapeHTML(str) {
  if (typeof str !== "string") return "";
  const tempDiv = document.createElement("div");
  tempDiv.textContent = str;
  return tempDiv.innerHTML;
}

async function fetchProductDetail() {
  try {
    const param = new URLSearchParams(window.location.search);
    const productId = param.get("id");

    const response = await fetch(`${API_URL}${productId}`);

    if (!response.ok) {
      console.error(`Connection error: ${response.status}`);
    }

    const data = await response.json();

    productDetail.innerHTML = `
      <div class="content-detail">
        <div class="product-image-section">
          <div class="badge-discount">
            ${data.discountPercentage}%
          </div>
          <img
            src="${escapeHTML(data.images[0])}"
            alt="${escapeHTML(data.title)}"
            class="main-image"
          />
        </div>

        <div class="product-info-section">
          <p class="brand">Brand:<span>${escapeHTML(data.brand)}</span>
          </p>
          <h1 class="product-title">${escapeHTML(data.title)}</h1>
          <div class="rating-stock">
            <span class="rating">${data.rating} / 5 ⭐</span>
            <span class="divider">|</span>
            <span class="stock status-in-stock">
              ${escapeHTML(data.availabilityStatus)}
              (${escapeHTML(data.stock)} items available)
            </span>
          </div>
          <div class="price-box">
            <span class="current-price"> $${data.price}</span>
            <span class="sku">SKU: ${escapeHTML(data.sku)}</span>
          </div>
          <p class="description">${escapeHTML(data.description)}</p>
          <div class="action-buttons">
            <button class="btn-add-to-cart">Thêm vào giỏ hàng</button>
          </div>
        </div>
      </div>

      <div class="reviews-section">
        <div class="parameter">
          <h3>Parameter</h3>
          <div class="specs-table">
            <div class="spec-row">
              <span class="spec-label">Tags:</span>
              <span class="spec-value">${escapeHTML(data.tags.join(", "))}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Weight:</span>
              <span class="spec-value">${data.weight}g</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Dimensions:</span>
              <span class="spec-value">
                ${data.dimensions.width} x
                ${data.dimensions.height} x
                ${data.dimensions.depth} cm
              </span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Warranty Information:</span>
              <span class="spec-value">${escapeHTML(data.warrantyInformation)}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Shipping Information:</span>
              <span class="spec-value">${escapeHTML(data.shippingInformation)}</span>
            </div>
            <div class="spec-row shadow-danger">
              <span class="spec-label">Return Policy:</span>
              <span class="spec-value text-danger">${escapeHTML(data.returnPolicy)}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Minimum purchase:</span>
              <span class="spec-value">${escapeHTML(data.minimumOrderQuantity)} products</span>
            </div>
          </div>
        </div>

        <div class="customer-reviews">
          <h3>Customer reviews</h3>
          ${data.reviews
            .map(
              (review) => `
                <div class="review-card">
                  <div class="review-header">
                    <span class="reviewer-name">
                      ${escapeHTML(review.reviewerName)}
                    </span>
                    <span class="review-stars">
                       ${review.rating}/5 ⭐
                    </span>
                  </div>
                  <p class="review-comment">
                    "${escapeHTML(review.comment)}"
                  </p>
                  <span class="review-date">
                    ${new Date(escapeHTML(review.date)).toLocaleDateString("vi-VN")}
                  </span>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    `;
  } catch (error) {
    console.error("An error occurred", error);
  }
}

document.addEventListener("DOMContentLoaded", fetchProductDetail);
