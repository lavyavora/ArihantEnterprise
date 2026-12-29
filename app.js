/* ==========================================================================
   Arihant Enterprise – Interactive App & Business Data
   Easy to update: just add new shop photos to images/ and append to GALLERY!
   ========================================================================== */

(() => {
  "use strict";

  const WA_NUMBER = "919004347780";
  const waLink = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Crisp inline SVG icon library
  const ICONS = {
    printer: `<svg viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    palette: `<svg viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    fileText: `<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    scan: `<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    book: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    pen: `<svg viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
    camera: `<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    key: `<svg viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
    gift: `<svg viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    shirt: `<svg viewBox="0 0 24 24"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
    smartphone: `<svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    frame: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    award: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    stamp: `<svg viewBox="0 0 24 24"><path d="M5 20h14"/><path d="M6 16h12a2 2 0 0 0-2-2h-1V9a3 3 0 0 0-6 0v5H8a2 2 0 0 0-2 2z"/></svg>`,
    tag: `<svg viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
    layers: `<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
    droplet: `<svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  };

  // Core Printing & Studio Services
  const SERVICES = [
    { icon: "printer", tag: "Instant", name: "Xerox & Photocopy", desc: "Fast, crisp single or bulk B/W and colour photocopies at affordable local rates." },
    { icon: "palette", tag: "HD Print", name: "Colour Printing", desc: "Vibrant colour prints for presentations, brochures, photos, certificates & school projects." },
    { icon: "fileText", tag: "Daily Use", name: "Black & White Printing", desc: "Sharp, economical laser printouts for resumes, office papers, notes & legal drafts." },
    { icon: "camera", tag: "5 Mins", name: "Urgent Passport Photos", desc: "Studio-quality passport, visa & ID photographs printed and neatly cut in just 5 minutes." },
    { icon: "scan", tag: "Digital", name: "Document Scanning", desc: "Clean high-resolution PDF/JPEG scans sent instantly to your email or WhatsApp." },
    { icon: "shield", tag: "Protect", name: "Lamination & Removal", desc: "Glossy & matte lamination for IDs, mark sheets & certificates — plus careful lamination removal." },
    { icon: "book", tag: "Finish", name: "Spiral Binding", desc: "Neat, durable spiral binding for reports, agreements, thesis copies & study notes." },
    { icon: "pen", tag: "In-Store", name: "Stationery & Craft", desc: "Pens, notebooks, files, folders, A4 sheets, craft stickers & school project supplies." },
    { icon: "laptop", tag: "Guided", name: "Online Form Assistance", desc: "Step-by-step filing support for Aadhaar, PAN, Passport, GST, PF & government portals." }
  ];

  // Government, Legal & Document Services (from GBP description + shop counter banner)
  const DOCUMENTS = [
    "Aadhaar Card",
    "PAN Card",
    "Company / Society PAN",
    "Voter ID",
    "Passport",
    "Driving Licence",
    "Udyam Aadhaar",
    "GST Registration",
    "Marriage Certificate",
    "Gazette Notification",
    "Domicile Certificate",
    "Income Certificate",
    "GAP Certificate",
    "Birth / Leaving Certificate",
    "Police Clearance (PCC)",
    "PF Services",
    "Ayushman Bharat Card",
    "Abha Card",
    "Gumasta Licence",
    "Food Licence (FSSAI)",
    "Electric Bill Name Change",
    "Gas Bill Name Change",
    "Stamp Papers",
    "Affidavits",
    "Notary / Agreements",
    "Legal Paper Works"
  ];

  // Custom Printed Gifts, Apparel & Business Print Products
  const PRODUCTS = [
    { icon: "coffee", cat: "gifts", label: "From ₹250", name: "Photo Mugs", desc: "Vibrant custom mugs starting at ₹250 — printed with your photo, quote, or business logo." },
    { icon: "gift", cat: "apparel", label: "Bestseller", name: "Heart & Sequin Cushions", desc: "Red heart plush & magic sequin cushions revealed with your favourite photo." },
    { icon: "shirt", cat: "apparel", label: "Custom Wear", name: "T-Shirt Printing", desc: "Personalised & team T-shirts for events, birthdays, sports & office branding." },
    { icon: "key", cat: "gifts", label: "Photo Gifts", name: "Photo Keychains", desc: "Compact, durable photo keepsakes in heart, square & custom shapes." },
    { icon: "droplet", cat: "gifts", label: "Photo Gifts", name: "Custom Water Bottles", desc: "Printed sippers & bottles with your name, photo or corporate logo." },
    { icon: "award", cat: "apparel", label: "Custom Wear", name: "Printed Caps", desc: "Caps customised with logos, event slogans or stylish monograms." },
    { icon: "smartphone", cat: "gifts", label: "Photo Gifts", name: "Mobile Covers", desc: "Customised back covers designed to fit popular smartphone models." },
    { icon: "frame", cat: "gifts", label: "Photo Gifts", name: "Photo Frames & Mirrors", desc: "Classic, heart-shaped & collage frames plus printed gift mirrors." },
    { icon: "layers", cat: "gifts", label: "Photo Gifts", name: "Tile Printing", desc: "Glossy ceramic photo tiles for home shelves, desks & special occasions." },
    { icon: "laptop", cat: "business", label: "Desk & Office", name: "Mouse Pad Printing", desc: "Smooth custom mouse pads with brand artwork or personal photos." },
    { icon: "tag", cat: "gifts", label: "Events", name: "Photo Badges", desc: "Pin badges printed for weddings, schools, rallies & corporate events." },
    { icon: "frame", cat: "business", label: "Branding", name: "Banners & Vinyl Printing", desc: "Eye-catching flex banners, shop boards & vinyl sticker printing." },
    { icon: "tag", cat: "business", label: "Office", name: "Name Plates", desc: "Clean, custom-engraved or printed name plates for homes & offices." },
    { icon: "stamp", cat: "business", label: "Office", name: "Rubber Stamps", desc: "Pre-inked & regular rubber stamps custom made to your business details." },
    { icon: "book", cat: "business", label: "Office", name: "Bill Books", desc: "Custom-printed invoice, receipt & challan books for local businesses." },
    { icon: "printer", cat: "business", label: "Maintenance", name: "Cartridge Refilling", desc: "Reliable ink & toner cartridge refilling to keep your printer running." },
    { icon: "fileText", cat: "business", label: "Stationery", name: "Notebooks, Files & Pens", desc: "Complete range of daily office, school & college stationery supplies." }
  ];

  // Google Business Profile Photo Gallery (5 unique high-res photos!)
  // Layout: Row 1 = 2 landscape (span-6), Row 2 = 3 portrait (span-4-tall)
  const GALLERY = [
    {
      src: "images/xerox-machines.jpg",
      alt: "Inside Arihant Enterprise showing dual heavy-duty xerox machines, lamination machine, passport photo samples, and stocked stationery shelves",
      category: "Equipment",
      title: "Dual Xerox & Lamination Workstation",
      pos: "center 55%",
      layout: "span-6"
    },
    {
      src: "images/services-board.jpg",
      alt: "Official Arihant Enterprise services signboard listing Marriage Certificate, Gumasta, Aadhaar, PAN, Affidavit, Notary, GST, Banner, Vinyl and Rubber Stamp services",
      category: "Services Board",
      title: "Complete List of Document & Print Services",
      pos: "center",
      layout: "span-6"
    },
    {
      src: "images/shop-front.jpg",
      alt: "Arihant Enterprise storefront at Shop No. 27, Sai Infotech decorated with marigold garland and bright yellow signage",
      category: "Storefront",
      title: "Shop No. 27, Sai Infotech Entrance",
      pos: "center 40%",
      layout: "span-4-tall"
    },
    {
      src: "images/custom-mugs.jpg",
      alt: "Custom printed photo mugs starting at ₹250, LED magic photo mirror, printed mobile covers, water bottle and payment QR codes",
      category: "From ₹250",
      title: "Printed Mugs, Mirrors & Phone Covers",
      pos: "center 30%",
      layout: "span-4-tall"
    },
    {
      src: "images/gift-display.jpg",
      alt: "Personalised gift wall display showing red heart cushion, magic sequin photo cushion, printed T-shirt, craft stickers and payment QR codes",
      category: "Custom Gifts",
      title: "Cushions, T-Shirts & Craft Wall",
      pos: "center 24%",
      layout: "span-4-tall"
    }
  ];

  // Verified 5-Star Reviews from Google Business Profile JSON
  const REVIEWS = [
    {
      name: "Urvashi Bandekar",
      date: "Oct 2026",
      rating: 5,
      comment: "Besttt!! Have all solution for any document related legal work!! Very kind and knowledgeable person."
    },
    {
      name: "Amar Variya",
      date: "Dec 2026",
      rating: 5,
      comment: "Nice sarvice with good attitude happy with Bhavesh Bhai"
    },
    {
      name: "Paresh Pancholi",
      date: "Oct 2023",
      rating: 5,
      comment: "All types of are been done on given timings . Good working person is sitting."
    },
    {
      name: "Jalpa Vora",
      date: "Dec 2026",
      rating: 5,
      comment: ""
    },
    {
      name: "Nandkishor Pabalkar",
      date: "Dec 2026",
      rating: 5,
      comment: ""
    },
    {
      name: "J B Digital Solutions",
      date: "Oct 2026",
      rating: 5,
      comment: ""
    }
  ];

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderServices() {
    const grid = $("#servicesGrid");
    if (!grid) return;
    grid.innerHTML = SERVICES.map((s) => `
      <article class="card card-dark reveal in">
        <div class="card-top">
          <div class="card-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.fileText}</div>
          <span class="card-tag">${s.tag}</span>
        </div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <a class="card-action" target="_blank" rel="noopener" href="${waLink("Hello Arihant Enterprise, I want to enquire about: " + s.name)}">
          Ask on WhatsApp ${ICONS.arrow}
        </a>
      </article>
    `).join("");
  }

  function renderDocuments(filterText = "") {
    const wrap = $("#docChips");
    const empty = $("#docEmpty");
    if (!wrap) return;
    const q = filterText.trim().toLowerCase();
    const list = q ? DOCUMENTS.filter((d) => d.toLowerCase().includes(q)) : DOCUMENTS;
    wrap.innerHTML = list.map((name) => `
      <a class="doc-chip" target="_blank" rel="noopener" href="${waLink("Hello Arihant Enterprise, I need assistance with: " + name)}">
        ${name}
      </a>
    `).join("");
    if (empty) empty.hidden = list.length > 0;
  }

  function renderProducts(category = "all") {
    const grid = $("#productsGrid");
    if (!grid) return;
    const list = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === category);
    grid.innerHTML = list.map((p) => `
      <article class="card card-light">
        <div class="card-top">
          <div class="card-icon" aria-hidden="true">${ICONS[p.icon] || ICONS.gift}</div>
          <span class="card-tag">${p.label}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <a class="card-action" target="_blank" rel="noopener" href="${waLink("Hello Arihant Enterprise, please share the price for: " + p.name)}">
          Ask for Price ${ICONS.arrow}
        </a>
      </article>
    `).join("");
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    if (!grid) return;
    grid.innerHTML = GALLERY.map((item, idx) => `
      <button type="button" class="gallery-item ${item.layout || ""}" data-lightbox-index="${idx}" aria-label="Enlarge photo: ${item.title}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy" style="object-position: ${item.pos || "center"};">
        <span class="gallery-overlay">
          <span>
            <span class="gallery-cat">${item.category}</span>
            <span class="gallery-title">${item.title}</span>
          </span>
          <span class="gallery-zoom" aria-hidden="true">${ICONS.zoom}</span>
        </span>
      </button>
    `).join("");
  }

  function initialsOf(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function renderReviews() {
    const grid = $("#reviewsGrid");
    if (!grid) return;
    grid.innerHTML = REVIEWS.map((r) => `
      <article class="review-card reveal">
        <div class="review-top">
          <div class="avatar" aria-hidden="true">${initialsOf(r.name)}</div>
          <div>
            <div class="reviewer-name">${r.name}</div>
            <div class="review-date">${r.date}</div>
          </div>
        </div>
        <div class="review-stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}</div>
        ${
          r.comment
            ? `<p class="review-text">“${r.comment}”</p>`
            : `<p class="review-text rating-only">Rated 5 stars on Google Business Profile.</p>`
        }
        <div class="review-source">
          <span class="g-badge" aria-hidden="true">G</span>
          Verified Google Review
        </div>
      </article>
    `).join("");
  }

  function populateServiceSelect() {
    const select = $("#qService");
    if (!select) return;
    const groups = [
      { label: "Printing & Xerox Services", items: SERVICES.map((s) => s.name) },
      { label: "Personalised Gifts & Branding", items: PRODUCTS.map((p) => p.name) },
      { label: "Documents & Legal Assistance", items: DOCUMENTS },
      { label: "General", items: ["Other Enquiry"] }
    ];
    select.innerHTML = groups
      .map(
        (g) =>
          `<optgroup label="${g.label}">${g.items
            .map((name) => `<option value="${name}">${name}</option>`)
            .join("")}</optgroup>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Live Open / Closed Status (Mumbai / IST, 10:00 AM – 8:30 PM Daily)
     ------------------------------------------------------------------------ */
  function updateOpenStatus() {
    const statusText = $("#openStatusText");
    const dot = $(".status-dot");
    if (!statusText || !dot) return;
    try {
      const now = new Date();
      const istParts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);
      const h = parseInt(istParts.find((p) => p.type === "hour").value, 10);
      const m = parseInt(istParts.find((p) => p.type === "minute").value, 10);
      const mins = h * 60 + m;
      const isOpen = mins >= 10 * 60 && mins < 20 * 60 + 30;
      dot.classList.toggle("closed", !isOpen);
      statusText.textContent = isOpen
        ? "Open Now · Until 8:30 PM"
        : "Closed · Opens Daily at 10:00 AM";
    } catch {
      statusText.textContent = "Open Daily · 10:00 AM – 8:30 PM";
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox Viewer
     ------------------------------------------------------------------------ */
  let currentLb = 0;
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCaption = $("#lbCaption");
  const lbCount = $("#lbCount");

  function openLightbox(index) {
    if (!lb || !GALLERY.length) return;
    currentLb = (index + GALLERY.length) % GALLERY.length;
    const item = GALLERY[currentLb];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.title;
    lbCount.textContent = `${currentLb + 1} / ${GALLERY.length}`;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    openLightbox(currentLb + delta);
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-index]");
    if (trigger) {
      openLightbox(Number(trigger.dataset.lightboxIndex) || 0);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = document.activeElement?.closest?.("[data-lightbox-index]");
      if (trigger && trigger.tagName !== "BUTTON") {
        e.preventDefault();
        openLightbox(Number(trigger.dataset.lightboxIndex) || 0);
        return;
      }
    }
    if (lb && !lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    }
  });

  $("#lbClose")?.addEventListener("click", closeLightbox);
  $("#lbBackdrop")?.addEventListener("click", closeLightbox);
  $("#lbPrev")?.addEventListener("click", () => stepLightbox(-1));
  $("#lbNext")?.addEventListener("click", () => stepLightbox(1));

  /* ------------------------------------------------------------------------
     Toast + Click-to-Copy
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Copied to clipboard!");
    }
  });

  /* ------------------------------------------------------------------------
     Enquiry Form -> WhatsApp
     ------------------------------------------------------------------------ */
  $("#enquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#formError");
    const name = $("#qName").value.trim();
    const phone = $("#qPhone").value.replace(/\D/g, "");
    const service = $("#qService").value;
    const details = $("#qDetails").value.trim() || "-";

    if (!name) {
      err.textContent = "Please enter your name.";
      err.hidden = false;
      $("#qName").focus();
      return;
    }
    if (phone.length < 10) {
      err.textContent = "Please enter a valid 10-digit mobile number.";
      err.hidden = false;
      $("#qPhone").focus();
      return;
    }

    err.hidden = true;
    const msg = `*New Enquiry – Arihant Enterprise*\nName: ${name}\nPhone: ${phone.slice(-10)}\nService: ${service}\nDetails: ${details}`;
    window.open(waLink(msg), "_blank", "noopener");
    showToast("Opening WhatsApp with your enquiry...");
  });

  /* ------------------------------------------------------------------------
     Product Filter Tabs & Document Search
     ------------------------------------------------------------------------ */
  $$(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderProducts(tab.dataset.filter);
    });
  });

  $("#docSearch")?.addEventListener("input", (e) => {
    renderDocuments(e.target.value);
  });

  /* ------------------------------------------------------------------------
     Mobile Nav, Header Scroll & Scroll-Spy
     ------------------------------------------------------------------------ */
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  const siteHeader = $("#siteHeader");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      siteHeader?.classList.toggle("scrolled", window.scrollY > 30);
    },
    { passive: true }
  );

  // Scroll-spy for nav links
  const navLinks = $$(".nav-link");
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Reveal on Scroll & Init
     ------------------------------------------------------------------------ */
  function initReveals() {
    const targets = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));
    setTimeout(() => {
      targets.forEach((el) => {
        if (!el.classList.contains("in")) el.classList.add("in");
      });
    }, 1800);
  }

  // Initialize everything
  renderServices();
  renderDocuments();
  renderProducts();
  renderGallery();
  renderReviews();
  populateServiceSelect();
  updateOpenStatus();
  initReveals();

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
