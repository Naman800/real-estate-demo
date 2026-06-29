// AURA Elite - Global Logic Script

document.addEventListener("DOMContentLoaded", () => {
  // 1. INJECT COMMON HEADER AND FOOTER
  injectHeader();
  injectFooter();
  injectPreloader();
  injectFloatingWidgets();

  // Load Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. PRELOADER & TRANSITIONS
  const loader = document.getElementById("preloader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
      }, 500); // smooth luxury transition
    });
    // Fallback if load takes too long
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
    }, 2500);
  }

  // 3. SCROLL PROGRESS & HEADER STATE
  const progressPercent = document.getElementById("scroll-progress");
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    // Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressPercent) progressPercent.style.width = scrolled + "%";

    // Header Shrink
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  // 4. MOBILE BURGER MENU TOGGLE
  const burger = document.querySelector(".burger-menu");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      burger.classList.toggle("toggle");
      // Add standard responsive absolute dropdown styling on the fly if needed
      if (navLinks.classList.contains("open")) {
        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "100%";
        navLinks.style.left = "0";
        navLinks.style.width = "100%";
        navLinks.style.background = "var(--bg-primary)";
        navLinks.style.padding = "20px";
        navLinks.style.borderBottom = "1px solid var(--border-color)";
        navLinks.style.boxShadow = "var(--shadow-md)";
      } else {
        navLinks.style.display = "";
      }
    });
  }

  // 5. WISHLIST MANAGEMENT
  initWishlist();

  // 6. CALCULATORS REGISTRATION
  initCalculators();

  // 7. FORMS SUBMISSIONS
  initForms();

  // 8. IMAGE LIGHTBOX INITIALIZATION
  initLightbox();

  // 9. COMPARE SYSTEM
  initCompare();
});

/* INJECT COMPONENTS */
function injectHeader() {
  const headerElem = document.querySelector("header");
  if (!headerElem) return;

  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  headerElem.className = "glass";
  headerElem.innerHTML = `
    <div class="container navbar">
      <a href="index.html" class="logo">
        <i data-lucide="compass" class="text-gold"></i>AURA <span>Elite</span>
      </a>
      <ul class="nav-links">
        <li><a href="index.html" class="${currentPath === 'index.html' ? 'active' : ''}">Home</a></li>
        <li><a href="about.html" class="${currentPath === 'about.html' ? 'active' : ''}">About</a></li>
        <li><a href="services.html" class="${currentPath === 'services.html' ? 'active' : ''}">Services</a></li>
        <li><a href="categories.html" class="${currentPath === 'categories.html' ? 'active' : ''}">Properties</a></li>
        <li><a href="gallery.html" class="${currentPath === 'gallery.html' ? 'active' : ''}">Gallery</a></li>
        <li><a href="blog.html" class="${currentPath === 'blog.html' ? 'active' : ''}">Insights</a></li>
        <li><a href="consultation.html" class="${currentPath === 'consultation.html' ? 'active' : ''}">Consultation</a></li>
      </ul>
      <div class="nav-actions">
        <button class="nav-icon-btn" id="open-wishlist-trigger" aria-label="Favorites">
          <i data-lucide="heart"></i>
          <span class="nav-badge" id="wishlist-count">0</span>
        </button>
        <a href="consultation.html" class="btn btn-gold btn-header">Book Call</a>
        <div class="burger-menu">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  `;
}

function injectFooter() {
  const footerElem = document.querySelector("footer");
  if (!footerElem) return;

  footerElem.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo" style="margin-bottom: 20px;">
            <i data-lucide="compass" class="text-gold"></i>AURA <span>Elite</span>
          </a>
          <p class="footer-description">Curators of India's most extraordinary residential and commercial properties. Delivering bespoke real estate advisory with absolute discretion.</p>
          <div class="social-links">
            <a href="#" class="social-icon" aria-label="Instagram"><i data-lucide="instagram"></i></a>
            <a href="#" class="social-icon" aria-label="LinkedIn"><i data-lucide="linkedin"></i></a>
            <a href="#" class="social-icon" aria-label="Facebook"><i data-lucide="facebook"></i></a>
            <a href="#" class="social-icon" aria-label="Twitter"><i data-lucide="twitter"></i></a>
          </div>
        </div>
        <div>
          <h4 class="footer-title">Navigation</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Bespoke Services</a></li>
            <li><a href="categories.html">Our Properties</a></li>
            <li><a href="gallery.html">Exhibition Gallery</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="partners.html">Partners Hub</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Contact Us</h4>
          <ul class="footer-links" style="color: var(--text-secondary); font-size: 0.9rem;">
            <li style="display: flex; gap: 8px; align-items: flex-start;">
              <i data-lucide="map-pin" style="color: var(--accent-primary); width: 22px; flex-shrink: 0;"></i>
              <span>Level 14, Worli Sea View Towers, Worli, Mumbai - 400018</span>
            </li>
            <li style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="phone" style="color: var(--accent-primary); flex-shrink: 0;"></i>
              <span>+91 22 6902 4500</span>
            </li>
            <li style="display: flex; gap: 8px; align-items: center;">
              <i data-lucide="mail" style="color: var(--accent-primary); flex-shrink: 0;"></i>
              <span>advisory@auraelite.com</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Insights Hub</h4>
          <p style="font-size: 0.9rem; margin-bottom: 15px;">Subscribe to receive quarterly market investment statements and private property previews.</p>
          <form class="newsletter-form" id="newsletter-form">
            <input type="email" placeholder="Your corporate email..." required class="newsletter-input">
            <button type="submit" class="newsletter-btn" aria-label="Submit"><i data-lucide="arrow-right"></i></button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 AURA Elite Private Office. All rights reserved.</p>
        <div class="footer-policies">
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms & Conditions</a>
          <a href="cookies.html">Cookie Policy</a>
        </div>
      </div>
    </div>
  `;
}

function injectPreloader() {
  const loaderCheck = document.getElementById("preloader");
  if (loaderCheck) return; // already in HTML
  
  const div = document.createElement("div");
  div.id = "preloader";
  div.innerHTML = `
    <h2 class="preloader-logo">AURA ELITE</h2>
    <div class="preloader-bar"></div>
  `;
  document.body.prepend(div);
  
  const progress = document.createElement("div");
  progress.id = "scroll-progress";
  document.body.prepend(progress);
}

function injectFloatingWidgets() {
  const container = document.createElement("div");
  container.className = "floating-widgets";
  container.innerHTML = `
    <a href="https://wa.me/912269024500" class="floating-btn float-whatsapp" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <i data-lucide="message-square"></i>
    </a>
    <a href="tel:+912269024500" class="floating-btn float-call" aria-label="Call Luxury Desk">
      <i data-lucide="phone"></i>
    </a>
  `;
  document.body.appendChild(container);
}

/* WISHLIST SYSTEM */
let wishlist = [];

function initWishlist() {
  wishlist = JSON.parse(localStorage.getItem("aura_wishlist")) || [];
  updateWishlistCount();

  // Create Wishlist Drawer
  let drawer = document.getElementById("wishlist-drawer");
  if (!drawer) {
    drawer = document.createElement("div");
    drawer.id = "wishlist-drawer";
    drawer.className = "glass";
    drawer.innerHTML = `
      <div class="wishlist-header">
        <h3>My Wishlist</h3>
        <button class="close-wishlist-btn">&times;</button>
      </div>
      <div class="wishlist-items"></div>
    `;
    document.body.appendChild(drawer);
  }

  // Bind Open/Close
  const trigger = document.getElementById("open-wishlist-trigger");
  if (trigger) {
    trigger.addEventListener("click", () => {
      drawer.classList.add("open");
      renderWishlistItems();
    });
  }

  const closeBtn = drawer.querySelector(".close-wishlist-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("open");
    });
  }
}

window.toggleWishlist = function(propertyId) {
  const index = wishlist.indexOf(propertyId);
  if (index === -1) {
    wishlist.push(propertyId);
    showToast("Added to Wishlist", "compass");
  } else {
    wishlist.splice(index, 1);
    showToast("Removed from Wishlist", "info");
  }
  localStorage.setItem("aura_wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
  renderWishlistItems();

  // Update button classes in active view
  const btns = document.querySelectorAll(`.property-wishlist-btn[data-id="${propertyId}"]`);
  btns.forEach(btn => btn.classList.toggle("active"));
};

function updateWishlistCount() {
  const badges = document.querySelectorAll("#wishlist-count");
  badges.forEach(badge => {
    badge.textContent = wishlist.length;
  });
}

function renderWishlistItems() {
  const container = document.querySelector(".wishlist-items");
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `<p style="text-align:center; color: var(--text-muted); margin-top: 50px;">Your wishlist is currently empty.</p>`;
    return;
  }

  // Load properties data
  if (typeof RealEstateData === "undefined") return;

  let html = "";
  wishlist.forEach(id => {
    const prop = RealEstateData.properties.find(p => p.id === id);
    if (prop) {
      html += `
        <div class="wishlist-item">
          <img src="${prop.image}" alt="${prop.name}" class="wishlist-item-img">
          <div class="wishlist-item-info">
            <h4>${prop.name}</h4>
            <p>${prop.location}</p>
            <span>${prop.formattedPrice || (prop.price / 10000000).toFixed(1) + ' Cr'}</span>
          </div>
          <button class="wishlist-item-remove" onclick="toggleWishlist('${prop.id}')" aria-label="Remove item">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      `;
    }
  });

  container.innerHTML = html;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* RECENTLY VIEWED */
window.trackRecentlyViewed = function(propertyId) {
  let viewed = JSON.parse(localStorage.getItem("aura_recently_viewed")) || [];
  viewed = viewed.filter(id => id !== propertyId);
  viewed.unshift(propertyId);
  if (viewed.length > 5) viewed.pop(); // keep top 5
  localStorage.setItem("aura_recently_viewed", JSON.stringify(viewed));
};

/* TOAST NOTIFICATIONS */
window.showToast = function(msg, iconName = "check") {
  let toastContainer = document.querySelector(".toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.className = "toast glass";
  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span>${msg}</span>
  `;
  toastContainer.appendChild(toast);
  if (typeof lucide !== 'undefined') lucide.createIcons();

  setTimeout(() => {
    toast.style.transform = "translateX(0)";
  }, 10);

  setTimeout(() => {
    toast.style.transform = "translateX(-150%)";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
};

/* FORMS SUBMISSIONS */
function initForms() {
  // Newsletter Form
  const newsletter = document.getElementById("newsletter-form");
  if (newsletter) {
    newsletter.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletter.reset();
      showToast("Subscription successful!", "check");
    });
  }

  // General inquiry / consultation forms
  const consultationForm = document.getElementById("consultation-booking-form");
  if (consultationForm) {
    consultationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      consultationForm.reset();
      showToast("Consultation booked! We will contact you shortly.", "calendar");
    });
  }
}

/* CALCULATORS */
function initCalculators() {
  const mortgageBtn = document.getElementById("calc-mortgage-btn");
  if (mortgageBtn) {
    mortgageBtn.addEventListener("click", calculateMortgage);
  }

  const roiBtn = document.getElementById("calc-roi-btn");
  if (roiBtn) {
    roiBtn.addEventListener("click", calculateROI);
  }
}

function calculateMortgage() {
  const principal = parseFloat(document.getElementById("mortgage-principal").value) || 0;
  const rate = parseFloat(document.getElementById("mortgage-rate").value) || 0;
  const years = parseFloat(document.getElementById("mortgage-years").value) || 0;

  if (principal <= 0 || rate <= 0 || years <= 0) {
    showToast("Please enter valid positive values.", "alert-triangle");
    return;
  }

  const monthlyRate = (rate / 12) / 100;
  const totalMonths = years * 12;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  document.getElementById("res-emi").textContent = formatCurrency(emi);
  document.getElementById("res-total-interest").textContent = formatCurrency(totalInterest);
  document.getElementById("res-total-payment").textContent = formatCurrency(totalPayment);
}

function calculateROI() {
  const cost = parseFloat(document.getElementById("roi-cost").value) || 0;
  const rent = parseFloat(document.getElementById("roi-rent").value) || 0;
  const expenses = parseFloat(document.getElementById("roi-expenses").value) || 0;

  if (cost <= 0 || rent <= 0) {
    showToast("Please enter valid property cost and monthly rent.", "alert-triangle");
    return;
  }

  const grossAnnualRent = rent * 12;
  const netAnnualRent = grossAnnualRent - expenses;
  const roiPercent = (netAnnualRent / cost) * 100;

  document.getElementById("res-annual-rent").textContent = formatCurrency(grossAnnualRent);
  document.getElementById("res-net-yield").textContent = formatCurrency(netAnnualRent);
  document.getElementById("res-roi-percent").textContent = roiPercent.toFixed(2) + "%";
}

function formatCurrency(val) {
  if (val >= 10000000) {
    return "₹" + (val / 10000000).toFixed(2) + " Cr";
  } else if (val >= 100000) {
    return "₹" + (val / 100000).toFixed(2) + " Lakh";
  } else {
    return "₹" + val.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }
}

/* LIGHTBOX FUNCTIONALITY */
let lightboxImages = [];
let currentLightboxIndex = 0;

function initLightbox() {
  const galleryItems = document.querySelectorAll(".lightbox-trigger");
  if (galleryItems.length === 0) return;

  // Compile list of image URLs
  lightboxImages = Array.from(galleryItems).map(item => item.getAttribute("src"));

  // Check / Create Lightbox elements
  let lightbox = document.getElementById("lightbox-modal");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "lightbox-modal";
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close">&times;</button>
        <button class="lightbox-nav lightbox-prev">&lsaquo;</button>
        <img id="lightbox-img" src="" alt="View property photo">
        <button class="lightbox-nav lightbox-next">&rsaquo;</button>
      </div>
    `;
    document.body.appendChild(lightbox);

    // Bind event handlers
    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", prevLightboxImg);
    lightbox.querySelector(".lightbox-next").addEventListener("click", nextLightboxImg);

    // Close on click outside image
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Add click listener to trigger images
  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      openLightbox(index);
    });
  });
}

function openLightbox(index) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  if (!modal || !img) return;

  currentLightboxIndex = index;
  img.src = lightboxImages[currentLightboxIndex];
  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; // disable background scroll
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) modal.style.display = "none";
  document.body.style.overflow = "";
}

function nextLightboxImg() {
  currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
  document.getElementById("lightbox-img").src = lightboxImages[currentLightboxIndex];
}

function prevLightboxImg() {
  currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  document.getElementById("lightbox-img").src = lightboxImages[currentLightboxIndex];
}

/* PROPERTY COMPARISON */
let compareList = [];

function initCompare() {
  // Create Comparison Drawer
  let drawer = document.getElementById("comparison-drawer");
  if (!drawer) {
    drawer = document.createElement("div");
    drawer.id = "comparison-drawer";
    drawer.innerHTML = `
      <div class="comp-header">
        <h4>Compare Properties (<span id="compare-count">0</span>/3)</h4>
        <div style="display:flex; gap: 15px; align-items:center;">
          <button class="btn btn-gold btn-sm" id="compare-submit-btn" style="padding: 6px 14px; font-size: 0.75rem;">Compare Now</button>
          <button class="close-wishlist-btn" id="close-compare-btn">&times;</button>
        </div>
      </div>
      <div class="comp-grid"></div>
    `;
    document.body.appendChild(drawer);
    
    document.getElementById("close-compare-btn").addEventListener("click", () => {
      drawer.classList.remove("open");
    });

    document.getElementById("compare-submit-btn").addEventListener("click", runComparisonView);
  }
}

window.toggleCompare = function(propertyId) {
  const drawer = document.getElementById("comparison-drawer");
  const index = compareList.indexOf(propertyId);

  if (index === -1) {
    if (compareList.length >= 3) {
      showToast("You can compare up to 3 properties maximum.", "alert-circle");
      return;
    }
    compareList.push(propertyId);
    showToast("Added to compare list.", "check");
  } else {
    compareList.splice(index, 1);
    showToast("Removed from compare list.", "info");
  }

  updateCompareDrawer();

  if (compareList.length > 0) {
    drawer.classList.add("open");
  } else {
    drawer.classList.remove("open");
  }
};

function updateCompareDrawer() {
  document.getElementById("compare-count").textContent = compareList.length;
  const grid = document.querySelector(".comp-grid");
  if (!grid || typeof RealEstateData === "undefined") return;

  let html = "";
  for (let i = 0; i < 3; i++) {
    const propId = compareList[i];
    if (propId) {
      const prop = RealEstateData.properties.find(p => p.id === propId);
      html += `
        <div class="comp-card filled">
          <button class="wishlist-item-remove" onclick="toggleCompare('${prop.id}')" style="position:absolute; top:10px; right:10px;">&times;</button>
          <img src="${prop.image}" alt="${prop.name}" style="width:100%; height:80px; object-fit:cover; border-radius:4px; margin-bottom:8px;">
          <h5 style="font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%;">${prop.name}</h5>
          <span style="font-size:0.8rem; color:var(--accent-primary); font-weight:600;">${prop.formattedPrice || (prop.price / 10000000).toFixed(1) + ' Cr'}</span>
        </div>
      `;
    } else {
      html += `
        <div class="comp-card">
          <i data-lucide="plus" style="width:24px; height:24px; margin-bottom:8px; color: var(--accent-secondary);"></i>
          <p style="font-size:0.75rem;">Add property to compare</p>
        </div>
      `;
    }
  }
  grid.innerHTML = html;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function runComparisonView() {
  if (compareList.length < 2) {
    showToast("Please select at least 2 properties to compare.", "info");
    return;
  }

  // Create an overlay modal dynamically for the detailed grid comparison
  let modal = document.getElementById("compare-detail-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "compare-detail-modal";
    modal.className = "modal-overlay";
    modal.style.display = "flex";
    modal.innerHTML = `
      <div class="modal-box" style="max-width: 900px;">
        <button class="modal-close" onclick="document.getElementById('compare-detail-modal').style.display='none'">&times;</button>
        <h2 style="font-size: 2rem; text-align:center; margin-bottom: 30px;">Property Comparison</h2>
        <div id="compare-table-container" style="overflow-x:auto;"></div>
      </div>
    `;
    document.body.appendChild(modal);
  } else {
    modal.style.display = "flex";
  }

  const props = compareList.map(id => RealEstateData.properties.find(p => p.id === id));
  
  let tableHtml = `
    <table style="width: 100%; border-collapse: collapse; text-align: left; min-width: 600px;">
      <thead>
        <tr style="border-bottom: 2px solid var(--accent-secondary);">
          <th style="padding: 15px; font-family: var(--font-sans); font-size: 0.85rem; text-transform: uppercase;">Feature</th>
          ${props.map(p => `<th style="padding: 15px; font-size: 1.1rem;">${p.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Image</td>
          ${props.map(p => `<td style="padding: 15px;"><img src="${p.image}" style="width: 150px; height: 100px; object-fit: cover; border-radius: 4px;"></td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Price</td>
          ${props.map(p => `<td style="padding: 15px; font-family: var(--font-serif); font-weight:600; font-size:1.1rem; color:var(--text-primary);">${p.formattedPrice || (p.price / 10000000).toFixed(1) + ' Cr'}</td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Location</td>
          ${props.map(p => `<td style="padding: 15px;">${p.location}</td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Area Size</td>
          ${props.map(p => `<td style="padding: 15px;">${p.area}</td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Bedrooms/Bathrooms</td>
          ${props.map(p => `<td style="padding: 15px;">${p.bedrooms ? `${p.bedrooms} BHK / ${p.bathrooms} Bath` : 'Commercial Floor'}</td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">Key Features</td>
          ${props.map(p => `<td style="padding: 15px; font-size:0.85rem;">${p.features.join(', ')}</td>`).join('')}
        </tr>
        <tr style="border-bottom: 1px solid var(--border-color);">
          <td style="padding: 15px; font-weight: 600; color: var(--accent-primary);">ROI / Yield</td>
          ${props.map(p => `<td style="padding: 15px; color: green; font-weight: 600;">${p.roi || 'Contact Desk'}</td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;

  document.getElementById("compare-table-container").innerHTML = tableHtml;
}

/* DOWNLOAD BROCHURE FUNCTIONALITY */
window.downloadBrochure = function(propertyName) {
  showToast("Preparing bespoke digital brochure...", "clock");
  setTimeout(() => {
    // Generate simple dynamic downloadable text block representing a premium PDF download
    const content = `AURA ELITE - BESPOKE PROPERTY BROCHURE\n\nProperty: ${propertyName}\nDate: June 2026\n\nThis brochure contains confidential specifications, structural layouts, and investment profiles curated specifically for high-net-worth acquisitions.\n\nTo arrange a private charter visit or request physical structural prints, contact Victoria Sterling at our Private Office: advisory@auraelite.com`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AURA_Elite_${propertyName.replace(/\s+/g, "_")}_Brochure.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Brochure downloaded successfully!", "check");
  }, 1200);
};

/* SHARE PROPERTY */
window.shareProperty = function(propertyName) {
  if (navigator.share) {
    navigator.share({
      title: `AURA Elite - ${propertyName}`,
      text: `View this premium listing from AURA Elite Private Office.`,
      url: window.location.href,
    }).catch(console.error);
  } else {
    // Fallback: Copy to clipboard
    navigator.clipboard.writeText(window.location.href);
    showToast("Listing URL copied to clipboard!", "link");
  }
};
