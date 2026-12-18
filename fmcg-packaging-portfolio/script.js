/**
 * Data-Driven FMCG Packaging Portfolio
 * ------------------------------------------------------------
 * Swap `image: ""` with your relative or hosted image paths
 * (e.g., "assets/dairy-milk-pouch.jpg"). Any empty or broken
 * image automatically renders a 1200 x 1500 px studio frame.
 */
const portfolioSections = [
  {
    id: "dairy-milk",
    title: "01. Dairy & Milk Brand",
    tagline:
      "High-velocity cold-chain packaging engineered for condensation resistance and instant morning-aisle recall.",
    items: [
      {
        title: "Vrinda A2 Full Cream Milk",
        spec: "Flexo Print • 500ml Pouch",
        caption:
          "High-contrast royal blue band with a 2-color opaque white underbase for crisp barcode and FSSAI legibility on chilled LDPE film.",
        image: ""
      },
      {
        title: "KisanPure Cultured Bilona Ghee",
        spec: "Offset + Gold Foil • 500ml Jar",
        caption:
          "Wrap-around matte BOPP label with micro-embossed heritage seal and tamper-evident neck sleeve built for premium modern trade.",
        image: ""
      },
      {
        title: "Nordic Curd & Probiotic Dahi",
        spec: "Dry Offset • 400g IML Cup",
        caption:
          "In-mold labeled PP tub utilizing soft pastel color-coding across fat variants for effortless freezer-door differentiation.",
        image: ""
      }
    ]
  },
  {
    id: "spices-masalas",
    title: "02. Spices & Masala Brand",
    tagline:
      "Aroma-lock barrier pouches and mono-cartons calibrated for rich spice photography and multi-SKU architecture.",
    items: [
      {
        title: "Zayka Heritage Garam Masala",
        spec: "Offset + Spot UV • 100g Carton",
        caption:
          "350gsm virgin SBS mono-carton with spot-varnished spice macro photography and a structured back-panel recipe & nutrition grid.",
        image: ""
      },
      {
        title: "Malabar Single-Origin Turmeric",
        spec: "Rotogravure • 200g Stand-Up Pouch",
        caption:
          "8-color rotogravure on matte metallized PET with selective gloss window and Pantone-matched curcumin yellow across all pack sizes.",
        image: ""
      },
      {
        title: "Chilli & Cumin Tadka Trio",
        spec: "Flexo Print • 50g Pillow Pack",
        caption:
          "Modular grid system allowing 14 regional spice variants to share common cylinder plates with a single swappable black-ink slug.",
        image: ""
      }
    ]
  },
  {
    id: "snacks-tea",
    title: "03. Snacks, Tea & Staples",
    tagline:
      "Impulse-ready snack bags, specialty tea tins, and pantry staples built for both kirana hooks and quick-commerce.",
    items: [
      {
        title: "Assam First-Flush Leaf Tea",
        spec: "Tin Litho + Emboss • 250g Caddy",
        caption:
          "Matte-varnished tinplate caddy with blind-debossed crest, Pantone forest green ground, and wrap-around batch coding band.",
        image: ""
      },
      {
        title: "CrunchMill Roasted Makhana",
        spec: "Rotogravure • 75g Nitrogen Pouch",
        caption:
          "Vibrant flavor-coded top bands and bold front-of-pack protein callouts designed to read clearly at 120px quick-commerce size.",
        image: ""
      },
      {
        title: "Sona Chakki Whole Wheat Atta",
        spec: "Flexo Print • 5kg Woven Sack",
        caption:
          "BOPP-laminated woven polypropylene bag with reinforced side-gusset branding and high-visibility Legal Metrology panel.",
        image: ""
      }
    ]
  }
];

function createStudioPlaceholder(title) {
  const placeholder = document.createElement("div");
  placeholder.className = "studio-placeholder";
  placeholder.innerHTML = `
    <div class="placeholder-top">
      <span>4:5 Packaging Slot</span>
      <span class="placeholder-dims">1200 &times; 1500 px</span>
    </div>
    <div class="placeholder-center">
      <span class="placeholder-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <path d="m21 15-5-5L5 21"/>
        </svg>
      </span>
      <span class="placeholder-label"></span>
      <span class="placeholder-hint">Paste image path in script.js</span>
    </div>
    <div class="placeholder-bottom">
      <span>Aspect 4:5</span>
      <span>Bleed +3mm</span>
    </div>
  `;
  placeholder.querySelector(".placeholder-label").textContent = title;
  return placeholder;
}

function renderPortfolio() {
  const root = document.getElementById("portfolio-root");
  if (!root) return;

  const fragment = document.createDocumentFragment();

  portfolioSections.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "category-block";
    sectionEl.id = section.id;

    const headerEl = document.createElement("div");
    headerEl.className = "category-header";

    const titleEl = document.createElement("h3");
    titleEl.className = "category-title";
    titleEl.textContent = section.title;

    const taglineEl = document.createElement("p");
    taglineEl.className = "category-tagline";
    taglineEl.textContent = section.tagline;

    headerEl.append(titleEl, taglineEl);

    const gridEl = document.createElement("div");
    gridEl.className = "cards-grid";

    section.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "work-card";

      const media = document.createElement("div");
      media.className = "work-media";

      const trimmedSrc = typeof item.image === "string" ? item.image.trim() : "";

      if (trimmedSrc) {
        const img = document.createElement("img");
        img.src = trimmedSrc;
        img.alt = `${item.title} — ${item.spec}`;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          media.replaceChildren(createStudioPlaceholder(item.title));
        });
        media.appendChild(img);
      } else {
        media.appendChild(createStudioPlaceholder(item.title));
      }

      const body = document.createElement("div");
      body.className = "work-body";

      const specBadge = document.createElement("span");
      specBadge.className = "spec-badge";
      specBadge.textContent = item.spec;

      const cardTitle = document.createElement("h4");
      cardTitle.className = "work-title";
      cardTitle.textContent = item.title;

      const caption = document.createElement("p");
      caption.className = "work-caption";
      caption.textContent = item.caption;

      body.append(specBadge, cardTitle, caption);
      card.append(media, body);
      gridEl.appendChild(card);
    });

    sectionEl.append(headerEl, gridEl);
    fragment.appendChild(sectionEl);
  });

  root.replaceChildren(fragment);
}

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("error");

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and project brief.";
      status.classList.add("error");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      status.textContent = "Please enter a valid work email address.";
      status.classList.add("error");
      return;
    }

    status.textContent = `Thanks, ${name}. Your inquiry is ready—expect a reply within 24 hours.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  initNavigation();
  initContactForm();

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
