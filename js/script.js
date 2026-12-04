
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
// LANGUAGE SWITCHER
// =================================

// const languageBtn = document.getElementById("languageBtn");

// const translations = {

//     en: {
//         brandTagline: "ACCESSORIES & GADGETS",
//         home: "Home",
//         products: "Products",
//         servicing: "Servicing",
//         about: "About",
//         contact: "Contact",

//         heroLabel: "YOUR ONE-STOP TECH DESTINATION",
//         heroTitle: 'Everything Your Phone <span>Needs.</span>',
//         heroDescription:
//             "Discover quality mobile accessories, the latest gadgets and reliable mobile servicing — all in one place at GAZI ENTERPRISE.",

//         exploreProducts: 'Explore Products <span>→</span>',
//         ourServices: "Our Services",
//         qualityProducts: "Quality Products",
//         customerSupport: "Customer Support"
//     },

//     bn: {
//         brandTagline: "মোবাইল এক্সেসরিজ ও গ্যাজেট",
//         home: "হোম",
//         products: "পণ্যসমূহ",
//         servicing: "মোবাইল সার্ভিসিং",
//         about: "আমাদের সম্পর্কে",
//         contact: "যোগাযোগ",

//         heroLabel: "আপনার প্রযুক্তির নির্ভরযোগ্য ঠিকানা",
//         heroTitle: 'আপনার ফোনের <span>সব প্রয়োজন।</span>',
//         heroDescription:
//             "মানসম্মত মোবাইল এক্সেসরিজ, আধুনিক গ্যাজেট এবং নির্ভরযোগ্য মোবাইল সার্ভিসিং — সবকিছু একসাথে GAZI ENTERPRISE-এ।",

//         exploreProducts: 'পণ্য দেখুন <span>→</span>',
//         ourServices: "আমাদের সেবাসমূহ",
//         qualityProducts: "মানসম্মত পণ্য",
//         customerSupport: "গ্রাহক সহায়তা"
//     }

// };

// let currentLanguage = "en";

// languageBtn.addEventListener("click", () => {

//     currentLanguage = currentLanguage === "en" ? "bn" : "en";

//     document.querySelectorAll("[data-i18n]").forEach(element => {

//         const key = element.dataset.i18n;

//         element.innerHTML = translations[currentLanguage][key];

//     });

//     document.documentElement.lang = currentLanguage;

//     languageBtn.textContent =
//         currentLanguage === "en" ? "বাংলা" : "English";

// });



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

    // Share product image and details
    inquiryButton.addEventListener("click", async (event) => {

        event.preventDefault();

        try {

            const response = await fetch(imageURL);

            if (!response.ok) {
                throw new Error("Could not load product image");
            }

            const imageBlob = await response.blob();

            const imageFile = new File(
                [imageBlob],
                `${productName.replace(/\s+/g, "-")}.jpg`,
                { type: imageBlob.type || "image/jpeg" }
            );

            if (
                navigator.canShare &&
                navigator.canShare({ files: [imageFile] })
            ) {

                await navigator.share({
                    files: [imageFile],
                    title: productName,
                    text: message
                });

            } else {

                window.open(whatsappURL, "_blank");

            }

        } catch (error) {

            if (error.name === "AbortError") {
                return;
            }

            console.error("Product sharing failed:", error);

            window.open(whatsappURL, "_blank");

        }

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