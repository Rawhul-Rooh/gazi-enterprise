// =================================
// GAZI ENTERPRISE
// PRODUCT DETAILS DATA
// =================================

const WHATSAPP_NUMBER = "8801836851054";

const products = {
  "wireless-earbuds": {
    name: "HOCO EQ34 Plus True Wireless Earbuds",
    category: "Audio Accessories",
    brand: "HOCO",
    model: "EQ34 Plus",
    image: "images/products/airbuds.jpg",

    description:
      "Experience wireless audio with the HOCO EQ34 Plus earbuds. Featuring Bluetooth 5.4 connectivity, ANC and ENC noise cancellation, touch controls and app-supported EQ customization, these earbuds are designed for convenient everyday listening. Enjoy up to 7 hours of playback and convenient Type-C charging.",

    specifications: {
      "Bluetooth Version": "5.4",
      Chipset: "Jerry AC7003D4",
      "Noise Cancellation": "ANC + ENC",
      "Earbud Battery": "40mAh each",
      "Charging Case Battery": "300mAh",
      "Playback Time": "Up to 7 hours",
      "Playback with ANC": "Up to 6 hours",
      "Charging Port": "USB Type-C",
      Controls: "Touch Control",
      "Additional Features":
        "App Support, Hall Switch, Custom EQ, Voice Assistant",
      Weight: "44.8g",
    },
  },

  "charger-cable-1": {
    name: "Anker Braided USB-C to Lightning Cable",
    category: "Charging",
    brand: "Anker",
    model: "A81A5P21",
    image: "images/products/charger&cable1.jpg",
    description:
      "A durable braided USB-C to Lightning cable designed for fast charging and data synchronization. Featuring Apple MFi certification, Power Delivery support and a reinforced nylon exterior, it offers reliable everyday charging for compatible iPhone, iPad and other Lightning devices.",
    specifications: {
      "Connector Type": "USB-C to Lightning",
      "Cable Length": "0.9 Metre",
      Certification: "Apple MFi Certified",
      "Charging Support": "USB Power Delivery (PD)",
      "Cable Material": "Braided Nylon",
      "Data Synchronization": "Supported",
      Durability: "Up to 10,000 bends",
    },
  },

  "charger-cable-2": {
    name: "Anker 313 GaN 30W Foldable Fast Charger",
    category: "Charging",
    brand: "Anker",
    model: "313 GaN (A2639P21)",
    image: "images/products/charger&cable2.jpg",
    description:
      "The Anker 313 GaN 30W Foldable Charger delivers efficient fast charging in a compact and portable design. Powered by GaN technology, it features USB-C Power Delivery, PowerIQ 3.0 and a foldable plug, making it suitable for compatible smartphones, tablets and other USB-C devices.",
    specifications: {
      Model: "A2639P21",
      "Maximum Output": "30W",
      Technology: "GaN",
      "Charging Port": "USB-C",
      "Charging Protocol": "Power Delivery",
      "Fast Charging": "PowerIQ 3.0",
      "Plug Design": "Foldable",
      "Safety Protection": "MultiProtect",
      Compatibility: "iPhone, Samsung Galaxy, iPad and more",
      Cable: "Not Included",
    },
  },

  "smart-gadget-1": {
    name: "Anker Zolo 30W PD+IQ Charger",
    category: "Technology",
    brand: "Anker",
    model: "A2698",
    image: "images/products/gadget1.jpg",
    description:
      "The Anker Zolo 30W PD+IQ Charger offers fast and efficient charging in a compact, stylish design. With a USB-C output, Power Delivery and PowerIQ technology, it delivers up to 30W of power for compatible smartphones, tablets and other USB-C devices.",
    specifications: {
      Model: "A2698",
      "Maximum Output": "30W",
      "Charging Port": "1 × USB-C",
      "Charging Technology": "GaN II",
      "Charging Protocols": "PD 3.0, PPS",
      PowerIQ: "PowerIQ 3.0",
      Input: "100–240V AC",
      Weight: "Approx. 49g",
      Design: "Compact",
      "Temperature Control": "Advanced Temperature Management",
    },
  },

  "smart-gadget-2": {
    name: "Awei PA-93 20000mAh 22.5W Power Bank",
    category: "Charging",
    brand: "Awei",
    model: "PA-93",
    image: "images/products/gadget2.jpg",
    description:
      "The Awei PA-93 is a high-capacity power bank designed for convenient charging on the go. With up to 22.5W fast charging, built-in USB-C and Lightning cables, and multiple charging ports, it allows you to charge different devices without carrying extra cables. Its digital LED display helps you monitor the remaining battery level.",
    specifications: {
      Model: "PA-93",
      "Battery Capacity": "20000mAh",
      "Maximum Output": "22.5W",
      "Battery Type": "Lithium Polymer",
      "USB-A Output": "Up to 22.5W",
      "USB-C Output": "Up to 22.5W",
      "Built-in USB-C Cable": "Up to 18W PD",
      "Built-in Lightning Cable": "Up to 18W PD",
      "Charging Protocols": "PD 3.0, QC 3.0, SCP, FCP, AFC",
      "Maximum Input": "18W",
      Display: "Digital LED",
      Dimensions: "144.5 × 69.6 × 31.3mm",
      Weight: "350g",
      Colour: "Black",
    },
  },

  headphones: {
    name: "Tuddrom F1 Gaming Wired Earphone",
    category: "Audio Accessories",
    brand: "Tuddrom",
    model: "F1",
    image: "images/products/headphones.jpg",
    description:
      "The Tuddrom F1 Gaming Wired Earphone is designed for gaming, music and everyday calls. It features a built-in microphone, a standard 3.5mm audio connector and a 1.2-metre cable. Its in-ear design and wired connection make it a convenient choice for compatible smartphones, laptops and gaming devices.",
    specifications: {
      Model: "F1",
      Type: "Wired In-Ear Earphone",
      Connector: "3.5mm Audio Jack",
      Impedance: "32Ω",
      Sensitivity: "103dB/mW",
      "Frequency Response": "20Hz–20,000Hz",
      "Cable Length": "1.2m",
      Microphone: "Built-in",
      "Wearing Style": "In-ear",
      Colour: "Black",
    },
  },

  "power-banks": {
    name: "Awei P63K 10000mAh 22.5W Power Bank",
    category: "Charging",
    brand: "Awei",
    model: "P63K",
    image: "images/products/powerbank.jpg",
    description:
      "The Awei P63K is a compact 10,000mAh power bank designed for convenient everyday charging. With up to 22.5W fast charging, multiple output ports and an LED digital battery indicator, it allows you to charge multiple compatible devices while keeping track of the remaining battery level.",
    specifications: {
      Model: "P63K",
      "Battery Capacity": "10000mAh",
      "Maximum Output": "22.5W",
      "Output Ports": "2 × USB-A, 1 × USB-C",
      "Input Ports": "USB-C / Micro-USB",
      "Charging Technology": "Fast Charging",
      Display: "LED Digital Battery Indicator",
      "Body Material": "ABS + PC",
      "Simultaneous Charging": "Supported",
      "Safety Protection":
        "Over-current, overvoltage, overheating, short circuit",
      Compatibility: "Smartphones, tablets, earbuds and gaming devices",
      Design: "Slim and Portable",
    },
  },

  speakers: {
    name: "Mini Wireless Bluetooth Speaker",
    category: "Audio Accessories",
    brand: "Unbranded",
    model: "ADVS684476",
    image: "images/products/speakers.jpg",
    description:
      "Enjoy your favourite music anywhere with this compact Mini Wireless Bluetooth Speaker. Featuring a portable round design, wireless Bluetooth connectivity and a rechargeable battery, it is suitable for everyday listening at home, in the office or outdoors.",
    specifications: {
      "Product Type": "Wireless Bluetooth Speaker",
      Design: "Compact Round",
      Connectivity: "Bluetooth",
      "Bluetooth Range": "Up to 10 metres",
      Battery: "Rechargeable",
      Portability: "Lightweight",
      Compatibility: "Smartphones, Tablets, Laptops",
      Colour: "Black",
    },
  },

    "oraimo-i12-wireless-headset": {
    name: "Oraimo I12 Wireless Headset",
    category: "Audio Accessories",
    brand: "Oraimo",
    model: "I12",
    image: "images/products/oraimo-i12.jpg",
    description:
      "The Oraimo I12 Wireless Headset offers high-definition sound and a comfortable fit. Its premium design makes it suitable for everyday entertainment. Contact GAZI ENTERPRISE for current price and availability.",
    specifications: {
      "Audio Description": "High-definition sound",
      "Fit": "Comfortable fit",
      "Design": "Premium design",
    },
  },

    "oneplus-65w-charger": {
    name: "OnePlus 65W Fast Charger with Cable",
    category: "Charging",
    brand: "OnePlus",
    model: "65W",
    image: "images/products/oneplus65.jpg",
    description:
      "The OnePlus 65W Fast Charger with Cable is designed for fast and convenient device charging. Contact GAZI ENTERPRISE for compatibility information, current price and availability.",
    specifications: {
      "Product Type": "Fast Wall Charger",
      "Output Power": "65W",
      "Included Accessory": "Charging Cable",
      Brand: "OnePlus",
    },
  },

};

// =================================
// LOAD SELECTED PRODUCT
// =================================

const productId = new URLSearchParams(window.location.search).get("id");

const product = products[productId];

if (product) {
  const detailImage = document.getElementById("detailImage");
  const detailCategory = document.getElementById("detailCategory");
  const detailName = document.getElementById("detailName");
  const detailDescription = document.getElementById("detailDescription");
  const detailWhatsApp = document.getElementById("detailWhatsApp");

  // Display Product Information
  detailImage.src = product.image;
  detailImage.alt = product.name;

  detailCategory.textContent = product.category;
  detailName.textContent = product.name;
  detailDescription.textContent = product.description;

  // Display Product Specifications

  const specificationsContainer = document.getElementById(
    "detailSpecifications",
  );

  const specificationsSection = document.querySelector(
    ".product-specifications",
  );

  if (product.specifications) {
    specificationsContainer.innerHTML = Object.entries(product.specifications)
      .map(
        ([name, value]) => `
        <div class="specification-row">
            <span>${name}</span>
            <strong>${value}</strong>
        </div>
    `,
      )
      .join("");
  } else {
    specificationsSection.style.display = "none";
  }

  // Update Browser Tab Title
  document.title = `${product.name} | GAZI ENTERPRISE`;

  // WhatsApp Inquiry
  const message =
    `Hello GAZI ENTERPRISE!\n\n` +
    `I'm interested in this product:\n\n` +
    `Product: ${product.name}\n` +
    `Category: ${product.category}\n\n` +
    `Please share the price and availability.`;

  detailWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  detailWhatsApp.target = "_blank";
  detailWhatsApp.rel = "noopener noreferrer";
} else {
  // Product Not Found
  document.getElementById("detailName").textContent = "Product Not Found";

  document.getElementById("detailDescription").textContent =
    "Sorry, this product could not be found. Please return to our product collection.";

  document.getElementById("detailImage").style.display = "none";

  document.getElementById("detailWhatsApp").style.display = "none";

  document.title = "Product Not Found | GAZI ENTERPRISE";
}
