
// =================================
// GAZI ENTERPRISE
// HEADER FUNCTIONALITY
// =================================

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");


// Mobile Menu Toggle

menuToggle.addEventListener("click", () => {

    mobileNav.classList.toggle("active");

    const isOpen = mobileNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close Mobile Menu After Clicking Link

const mobileLinks = mobileNav.querySelectorAll(".nav-link");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});



// =================================
// FOOTER CURRENT YEAR
// =================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}



// =================================
// PRODUCT WHATSAPP IMAGE + INQUIRY
// =================================

const WHATSAPP_NUMBER = "8801836851054";

const productCards = document.querySelectorAll(".product-card");

productCards.forEach(card => {

    const productName = card.querySelector("h3").textContent.trim();

    const productCategory =
        card.querySelector(".product-category").textContent.trim();

    const productImage = card.querySelector(".product-image img");

    const inquiryButton = card.querySelector(".product-btn");

    const imageURL = productImage.src;

    const message =
        `Hello GAZI ENTERPRISE!\n\n` +
        `I'm interested in this product:\n\n` +
        `Product: ${productName}\n` +
        `Category: ${productCategory}\n\n` +
        `Please share the price and availability.`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            message + `\n\nProduct Image: ${imageURL}`
        )}`;

    // Fallback link
    inquiryButton.href = whatsappURL;
    inquiryButton.target = "_blank";
    inquiryButton.rel = "noopener noreferrer";

   
// Send product details directly to WhatsApp
inquiryButton.addEventListener("click", (event) => {

    event.preventDefault();

    window.open(whatsappURL, "_blank");

});

});

// =================================
// PRODUCT SEARCH & CATEGORY FILTER
// =================================

const productSearch = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const allProductCards = document.querySelectorAll(".product-card");

let activeCategory = "all";

// Filter Products Function
function filterProducts() {

    const searchText = productSearch.value.toLowerCase().trim();

    allProductCards.forEach(card => {

        const productName = card.querySelector("h3").textContent.toLowerCase();

        const productCategory = card.querySelector(".product-category").textContent.trim();

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            activeCategory === "all" ||
            productCategory === activeCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

}

// Search Event
productSearch.addEventListener("input", filterProducts);

// Category Filter Events
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.filter;

        // Update Active Button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});



// =================================
// PRODUCT DETAILS PAGE LINKS
// =================================

const productDetailIds = [
    "wireless-earbuds",
    "charger-cable-1",
    "charger-cable-2",
    "smart-gadget-1",
    "smart-gadget-2",
    "headphones",
    "power-banks",
    "speakers",
    "oraimo-i12-wireless-headset",
    "oneplus-65w-charger"
];

document.querySelectorAll(".product-card").forEach((card, index) => {

    const detailsButton = document.createElement("a");

    detailsButton.href = `product.html?id=${productDetailIds[index]}`;

    detailsButton.className = "product-details-btn";

    detailsButton.innerHTML = `
        View Details <i class="fas fa-arrow-right"></i>
    `;

    const inquiryButton = card.querySelector(".product-btn");

    inquiryButton.insertAdjacentElement("beforebegin", detailsButton);

});


// ================================
// SCROLL TO TOP FUNCTIONALITY
// ================================

const scrollToTopButton = document.getElementById("scrollToTop");

if (scrollToTopButton) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            scrollToTopButton.classList.add("show");
        } else {
            scrollToTopButton.classList.remove("show");
        }

    });

    scrollToTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
