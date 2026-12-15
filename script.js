// BK Private Limited — Interactive Portfolio, Modal & Inquiry Form Logic

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 3. Portfolio category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.hidden = !shouldShow;
      });
    });
  });

  // 4. Architectural Project Brief Modal
  const projectData = {
    "courtyard-villa": {
      category: "HOUSE DESIGN // BK-H01",
      title: "The Courtyard Crest Villa",
      specs: "2,850 SQ. FT. · G+1 DUPLEX · MODERN TROPICAL",
      desc: "A sun-filled family house organized around a central landscaped courtyard, maximizing cross-ventilation and indoor-outdoor living while keeping street-facing facades private.",
      deliverables: [
        "Complete 2D Vastu-aligned Ground & First Floor Plans",
        "Cantilevered Teak Soffit & Concrete 3D Elevation",
        "Double-Height Living Room & Modular Kitchen Interior Package",
        "Structural, Electrical & Plumbing Working Drawings"
      ],
      inquiryType: "House Architecture (New Build)"
    },
    "verve-shop": {
      category: "SHOP & RETAIL // BK-S01",
      title: "Verve Flagship Apparel Shop",
      specs: "1,150 SQ. FT. · GROUND FLOOR RETAIL · HIGH-STREET FRONTAGE",
      desc: "Designed to pull street footfall indoors with an illuminated fascia, frameless glass showcase window, warm recessed spotlights, and durable terrazzo flooring.",
      deliverables: [
        "High-Impact Storefront Elevation & Signage Layout",
        "Customer Circulation & Merchandising Zone Plan",
        "Custom Walnut Display Shelving & Billing Counter Joinery",
        "False Ceiling, Track Lighting & HVAC Ducting Drawings"
      ],
      inquiryType: "Shop & Showroom Design"
    },
    "horizon-townhouse": {
      category: "HOUSE DESIGN // BK-H02",
      title: "Horizon 30×40 Townhouse",
      specs: "1,200 SQ. FT. PLOT · G+2 RESIDENCE · COMPACT URBAN",
      desc: "Engineered for standard 30×40 urban residential plots, integrating covered stilt parking, a bright open-plan living floor, and a breezy pergola terrace lounge.",
      deliverables: [
        "Space-Optimized 3BHK + Home Office Floor Planning",
        "North/East Facing Elevation Variations",
        "Staircase Skylight & Ventilation Shaft Detailing",
        "Contractor-Ready Bar Bending & Column Schedules"
      ],
      inquiryType: "House Architecture (New Build)"
    },
    "kanso-boutique": {
      category: "SHOP & RETAIL // BK-S02",
      title: "Kanso Corner Boutique & Cafe",
      specs: "850 SQ. FT. · CORNER COMMERCIAL UNIT · BESPOKE INTERIORS",
      desc: "An inviting corner shop featuring arched plaster portals, compact back-of-house prep zoning, and warm natural textures tailored for boutique retail or specialty hospitality.",
      deliverables: [
        "Corner Dual-Frontage Shop Facade Design",
        "Ergonomic Counter, Display & Waiting Zone Layout",
        "3D Day & Night Exterior Lighting Simulation",
        "Tile, Texture Paint & Hardware Finish Schedule"
      ],
      inquiryType: "Shop & Showroom Design"
    },
    "minimalist-living": {
      category: "HOUSE LIVING // BK-INT-01",
      title: "Minimalist Daylight Living Room",
      specs: "280 – 450 SQ. FT. · MODERN PLASTER & OAK · NATURAL LIGHT",
      desc: "A serene open living room centered around tall architectural daylight windows, floating wooden console cabinetry, and warm neutral textures built for modern family homes.",
      deliverables: [
        "Furniture Layout & Sofa Seating Clearance Plan",
        "Floating TV Console Carpentry & Concealed Wiring Detail",
        "Wall Paint, Curtains & Flooring Finish Schedule",
        "3D Daylight & Evening Lighting Renders"
      ],
      inquiryType: "3D Elevation & Interior Renovation"
    },
    "gaming-lounge": {
      category: "GAMING & STUDIO // BK-INT-02",
      title: "Ambient Gaming & Creator Lounge",
      specs: "180 – 320 SQ. FT. · RGB COVE CEILING · DUAL WORKSTATION",
      desc: "Designed for gamers, streamers, and media enthusiasts—combining perimeter smart RGB ceiling lighting, matte charcoal walls, dual-monitor desk ergonomics, and lounge seating.",
      deliverables: [
        "False Ceiling & Smart RGB Cove Lighting Plan",
        "Acoustic Wall Paneling & Floating Illuminated Shelving",
        "Dedicated Power, LAN & Dual-Monitor Cable Routing",
        "3D Ambient Lighting Views & Paint Codes"
      ],
      inquiryType: "3D Elevation & Interior Renovation"
    },
    "commercial-studio": {
      category: "OFFICE & COMMERCIAL // BK-INT-03",
      title: "Contemporary Workspace & Client Studio",
      specs: "900 – 2,400 SQ. FT. · ACOUSTIC GLASS PODS · LINEAR LED",
      desc: "A modern commercial workspace integrating exposed concrete ceiling character, curved linear LED lighting, timber-framed glass meeting booths, and a welcoming client lounge.",
      deliverables: [
        "Workstation Bay & Acoustic Pod Zoning Plan",
        "Curved Linear Ceiling Light & Track Spot Layout",
        "Custom Circular Reception & Lounge Joinery Detail",
        "Electrical, Data Networking & HVAC Coordination Drawings"
      ],
      inquiryType: "Shop & Showroom Design"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalDesc = document.getElementById("modalDesc");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalInquireBtn = document.getElementById("modalInquireBtn");
  const projectTypeSelect = document.getElementById("projectType");

  let activeProjectInquiryType = "";

  function closeModal() {
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".project-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const item = projectData[key];
      if (!item || !modal) return;

      modalCategory.textContent = item.category;
      modalTitle.textContent = item.title;
      modalSpecs.textContent = item.specs;
      modalDesc.textContent = item.desc;
      activeProjectInquiryType = item.inquiryType;

      modalDeliverables.innerHTML = "";
      item.deliverables.forEach((del) => {
        const li = document.createElement("li");
        li.textContent = del;
        modalDeliverables.appendChild(li);
      });

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      if (projectTypeSelect && activeProjectInquiryType) {
        projectTypeSelect.value = activeProjectInquiryType;
      }
      if (modalTitle && modalInquireBtn.getAttribute("href")?.startsWith("index.html")) {
        modalInquireBtn.href = `index.html?design=${encodeURIComponent(modalTitle.textContent)}#contact`;
      }
      closeModal();
    });
  }

  // Pre-fill inquiry form when arriving from Page 2 (designs.html?design=...)
  const params = new URLSearchParams(window.location.search);
  const chosenDesign = params.get("design");
  const messageField = document.getElementById("message");
  if (chosenDesign && messageField && !messageField.value.trim()) {
    messageField.value = `Interested in the "${chosenDesign}" design concept. Please share pricing and layout options for my space.`;
    if (projectTypeSelect && !projectTypeSelect.value) {
      projectTypeSelect.value = chosenDesign.toLowerCase().includes("workspace")
        ? "Shop & Showroom Design"
        : "3D Elevation & Interior Renovation";
    }
  }

  // 5. Contact Form Validation & Email Notification Delivery
  const NOTIFY_EMAIL = "plakshmiprasannakumar333@gmail.com";
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${NOTIFY_EMAIL}`;

  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formSuccess = document.getElementById("formSuccess");
  const successBadge = document.getElementById("successBadge");
  const successHeading = document.getElementById("successHeading");
  const successMessage = document.getElementById("successMessage");
  const inquirySummary = document.getElementById("inquirySummary");
  const mailtoFallbackBtn = document.getElementById("mailtoFallbackBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");

  function setFieldError(id, message) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(`${id}Error`);
    if (!input || !errorEl) return;

    const fieldWrapper = input.closest(".field");
    if (message) {
      fieldWrapper?.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      fieldWrapper?.classList.remove("has-error");
      errorEl.textContent = "";
    }
  }

  function buildMailtoHref(data) {
    const subject = `[BK Private Limited] New ${data.projectType} Inquiry (${data.refCode})`;
    const body = [
      `Reference ID: ${data.refCode}`,
      `Client Name: ${data.fullName}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Client Email: ${data.email}`,
      `Project Category: ${data.projectType}`,
      `Plot / Shop Size: ${data.areaSize || "Not specified"}`,
      `Site Location: ${data.city || "Not specified"}`,
      "",
      "Project Details:",
      data.message
    ].join("\n");

    return `mailto:${NOTIFY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const projectType = document.getElementById("projectType").value.trim();
      const areaSize = document.getElementById("areaSize").value.trim();
      const city = document.getElementById("city").value.trim();
      const message = document.getElementById("message").value.trim();

      let valid = true;

      if (fullName.length < 2) {
        setFieldError("fullName", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError("fullName", "");
      }

      if (phone.length < 7) {
        setFieldError("phone", "Please enter a valid contact number.");
        valid = false;
      } else {
        setFieldError("phone", "");
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        setFieldError("email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("email", "");
      }

      if (!projectType) {
        setFieldError("projectType", "Please select House or Shop design service.");
        valid = false;
      } else {
        setFieldError("projectType", "");
      }

      if (message.length < 8) {
        setFieldError("message", "Please share a few details about your project.");
        valid = false;
      } else {
        setFieldError("message", "");
      }

      if (!valid) return;

      const refCode = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
      const payload = {
        refCode,
        fullName,
        phone,
        email,
        projectType,
        areaSize,
        city,
        message
      };

      if (mailtoFallbackBtn) {
        mailtoFallbackBtn.href = buildMailtoHref(payload);
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Notification...";
      }

      let emailSentRemotely = false;
      const isHttpHost = window.location.protocol === "http:" || window.location.protocol === "https:";

      if (isHttpHost) {
        try {
          const response = await fetch(FORMSUBMIT_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              _subject: `BK Private Limited: New ${projectType} Inquiry (${refCode})`,
              _template: "table",
              _captcha: "false",
              referenceId: refCode,
              name: fullName,
              phone,
              email,
              projectCategory: projectType,
              plotOrShopSize: areaSize || "Not specified",
              siteLocation: city || "Not specified",
              projectDetails: message
            })
          });
          if (response.ok) {
            const result = await response.json();
            emailSentRemotely = Boolean(result.success);
          }
        } catch {
          emailSentRemotely = false;
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Notification & Project Inquiry";
      }

      if (emailSentRemotely) {
        successBadge.textContent = "EMAIL NOTIFICATION SENT";
        successHeading.textContent = "Thank you. Notification sent to our studio.";
        successMessage.innerHTML = `An email alert with your project details has been sent to <strong>${NOTIFY_EMAIL}</strong>.`;
      } else {
        successBadge.textContent = "SEND VIA EMAIL APP";
        successHeading.textContent = "Inquiry prepared for email delivery.";
        successMessage.innerHTML = isHttpHost
          ? `Click <strong>Open in Email App</strong> below to send your inquiry directly to <strong>${NOTIFY_EMAIL}</strong>.`
          : `Because this page is opened locally (<code>file://</code>), automatic web-form delivery requires hosting online. Click <strong>Open in Email App</strong> below to send this directly to <strong>${NOTIFY_EMAIL}</strong>.`;
      }

      inquirySummary.innerHTML = `
        <strong>Reference ID:</strong> ${refCode}<br />
        <strong>Client:</strong> ${escapeHtml(fullName)} (${escapeHtml(phone)})<br />
        <strong>Service:</strong> ${escapeHtml(projectType)}<br />
        <strong>Plot / Shop Size:</strong> ${escapeHtml(areaSize || "Not specified")}<br />
        <strong>Location:</strong> ${escapeHtml(city || "Not specified")}
      `;

      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      contactForm.reset();
      formSuccess.hidden = true;
      contactForm.hidden = false;
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
});
