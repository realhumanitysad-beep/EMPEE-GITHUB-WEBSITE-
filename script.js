/* ==========================================================================
   Empee Educational Services: site behaviour (vanilla JavaScript)
   ========================================================================== */

/* --------------------------------------------------------------------------
   EDIT YOUR DETAILS HERE
   Fill in the text between the quotation marks. Anything left empty keeps
   showing its placeholder on the website. Never put passwords or API keys here.
   -------------------------------------------------------------------------- */
const CONFIG = {
  email: "",            // Your public email address
  whatsapp: "",         // Country code + number, digits only. Nigeria starts with 234
  phone: "",            // Phone number exactly as you want it displayed
  address: "",          // Office address
  hours: "",            // Opening hours
  volunteerFormUrl: "", // Optional: full https:// link to a volunteer registration form
  social: {             // Full https:// links
    facebook: "",
    instagram: "",
    x: "",
    linkedin: "",
    youtube: ""
  },
  projects: {           // link: full https:// address. image: e.g. "images/project1.webp"
    project1: { link: "", image: "", alt: "" },
    project2: { link: "", image: "", alt: "" },
    project3: { link: "", image: "", alt: "" }
  }
};

(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clean = (value) => (typeof value === "string" ? value.trim() : "");
  const isWebLink = (value) => /^https?:\/\/\S+$/i.test(clean(value));
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hasObserver = "IntersectionObserver" in window;

  const email = clean(CONFIG.email);
  const whatsapp = clean(CONFIG.whatsapp).replace(/\D/g, "");

  /* ---------- Small message at the bottom of the screen ---------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(text) {
    window.clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4500);
  }

  function openExternal(link) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  /* ---------- Apply contact details, social links and projects ---------- */
  $$("[data-config]").forEach((node) => {
    const value = clean(CONFIG[node.dataset.config]);
    if (value) node.textContent = value;
  });

  $$('[data-contact="whatsapp"]').forEach((link) => {
    if (whatsapp) {
      link.href = "https://wa.me/" + whatsapp;
      openExternal(link);
    } else {
      link.addEventListener("click", () =>
        showToast("The WhatsApp number has not been added yet. You can write and copy your message in the form."));
    }
  });

  $$('[data-contact="email"]').forEach((link) => {
    if (email) {
      link.href = "mailto:" + email;
    } else {
      link.addEventListener("click", () =>
        showToast("The email address has not been added yet. You can write and copy your message in the form."));
    }
  });

  $$("[data-social]").forEach((link) => {
    const url = clean((CONFIG.social || {})[link.dataset.social]);
    const label = link.textContent.trim();
    if (isWebLink(url)) {
      link.href = url;
      openExternal(link);
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("The " + label + " page has not been added yet.");
      });
    }
  });

  $$("[data-project]").forEach((card) => {
    const data = (CONFIG.projects || {})[card.dataset.project] || {};
    const button = $("[data-project-link]", card);
    const title = $("h3", card);

    if (clean(data.image)) {
      const placeholder = $(".project-shot svg", card);
      const image = new Image(800, 460);
      image.alt = clean(data.alt) || "Screenshot of " + title.textContent.trim();
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("load", () => {
        const caption = $("figcaption", card);
        if (caption) caption.remove();
      });
      /* A wrong file path brings the placeholder back */
      image.addEventListener("error", () => image.replaceWith(placeholder));
      image.src = clean(data.image);
      placeholder.replaceWith(image);
    }

    if (isWebLink(data.link)) {
      const anchor = document.createElement("a");
      anchor.className = button.className;
      anchor.innerHTML = button.innerHTML;
      anchor.href = clean(data.link);
      openExternal(anchor);
      button.replaceWith(anchor);
    } else {
      button.addEventListener("click", () => showToast("This project link has not been added yet."));
    }
  });

  const volunteerButton = $("#volunteerRegister");
  const volunteerUrl = clean(CONFIG.volunteerFormUrl);
  if (volunteerButton && isWebLink(volunteerUrl)) {
    volunteerButton.href = volunteerUrl;
    openExternal(volunteerButton);
    delete volunteerButton.dataset.topic;
    delete volunteerButton.dataset.prefill;
  }

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const header = $("#siteHeader");
  const toggle = $("#menuToggle");
  const menu = $("#navMenu");
  const desktopQuery = window.matchMedia("(min-width: 1060px)");

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", String(open));
    $("#menuLabel").textContent = open ? "Close menu" : "Open menu";
    $$("main, .site-footer").forEach((node) => { node.inert = open; });
  }
  const menuIsOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => setMenu(!menuIsOpen()));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  $(".brand", header).addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
  const closeOnDesktop = (event) => { if (event.matches) setMenu(false); };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", closeOnDesktop);

  /* ---------- Header shadow and current section in the navigation ---------- */
  const navLinks = $$("#navMenu ul a");
  const sections = $$("main section[id]");
  let ticking = false;

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    const marker = window.innerHeight * 0.35;
    let current = "home";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= marker) current = section.id;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = "contact";
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === "#" + current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealItems = $$(".reveal");
  if (hasObserver) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
    /* Keyboard users must never land on something invisible */
    document.addEventListener("focusin", (event) => {
      const hidden = event.target.closest(".reveal:not(.is-visible)");
      if (hidden) hidden.classList.add("is-visible");
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Statistics counters ----------
     Add real figures in index.html, for example: data-count="250" data-suffix="+"
     While data-count is empty the counter settles on the "00" placeholder.      */
  function runCounter(node) {
    const raw = clean(node.dataset.count);
    const target = Number(raw);
    const real = raw !== "" && Number.isFinite(target) && target >= 0;
    const suffix = real ? clean(node.dataset.suffix) : "";
    const finalText = real ? target.toLocaleString("en-NG") + suffix : "00";
    if (real) {
      const note = node.parentElement.querySelector(".stat-note");
      if (note) note.remove();
    }
    if (motionQuery.matches) { node.textContent = finalText; return; }
    /* Placeholders roll as zeros, so no made-up figure ever appears on screen */
    if (!real) { node.classList.add("is-rolling"); return; }

    const duration = 1400;
    let start;
    function frame(time) {
      if (start === undefined) start = time;
      const progress = Math.min((time - start) / duration, 1);
      if (progress === 1) { node.textContent = finalText; return; }
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(target * eased).toLocaleString("en-NG") + suffix;
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  const counters = $$(".stat-number");
  if (hasObserver) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((node) => counterObserver.observe(node));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Resource tabs (arrow keys, Home and End supported) ---------- */
  const tabs = $$('[role="tab"]');
  function selectTab(tab, moveFocus) {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
    });
    if (moveFocus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab, false));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        selectTab(tabs[next], true);
      }
    });
  });
  if (tabs.length) selectTab(tabs[0], false);

  /* ---------- News filters ---------- */
  const filterButtons = $$("[data-filter]");
  const newsGrid = $("#newsGrid");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      let count = 0;
      $$(".news-card", newsGrid).forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) {
          count += 1;
          card.classList.add("is-visible");
        }
      });
      newsGrid.classList.toggle("is-filtered", filter !== "all");
      $("#newsStatus").textContent = count + (count === 1 ? " update shown" : " updates shown");
    });
  });

  /* ---------- FAQ accordion (one answer open at a time) ---------- */
  const questions = $$(".faq-question");
  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const open = question.getAttribute("aria-expanded") !== "true";
      questions.forEach((item) => {
        const active = item === question && open;
        item.setAttribute("aria-expanded", String(active));
        item.closest(".faq-item").classList.toggle("is-open", active);
      });
    });
  });

  /* ---------- Contact form ----------
     There is no server. The form only prepares a message and hands it to
     WhatsApp, the visitor's email app, or the clipboard.                 */
  const form = $("#contact-form");
  const nameField = $("#name");
  const replyField = $("#reply");
  const topicField = $("#topic");
  const messageField = $("#message");
  const status = $("#formStatus");
  let lastPrefill = "";

  /* Links with data-topic fill in the form before scrolling to it */
  $$("[data-topic]").forEach((link) => {
    link.addEventListener("click", () => {
      topicField.value = link.dataset.topic;
      const current = messageField.value;
      /* Never overwrite something the visitor typed */
      if (current.trim() === "" || current === lastPrefill) {
        lastPrefill = link.dataset.prefill || "";
        messageField.value = lastPrefill;
        setError(messageField, "");
      }
      status.textContent = "";
    });
  });

  function setError(field, text) {
    const error = document.getElementById(field.id + "-error");
    if (error) error.textContent = text;
    if (text) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function validate() {
    setError(nameField, nameField.value.trim() ? "" : "Enter your name.");
    setError(messageField, messageField.value.trim() ? "" : "Write your message.");
    const firstInvalid = $('[aria-invalid="true"]', form);
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  [nameField, messageField].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.value.trim()) setError(field, "");
    });
  });

  function buildMessage() {
    const lines = [
      "Hello EMPEE,",
      "",
      messageField.value.trim(),
      "",
      "Topic: " + topicField.value,
      "Name: " + nameField.value.trim()
    ];
    if (replyField.value.trim()) lines.push("Reply to: " + replyField.value.trim());
    return lines.join("\n");
  }

  function copyText(text) {
    const fallback = () => new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      if (copied) resolve(); else reject(new Error("Copy failed"));
    });
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(fallback);
    }
    return fallback();
  }

  $$("[data-send]").forEach((button) => {
    button.addEventListener("click", () => {
      status.textContent = "";
      if (!validate()) return;
      const action = button.dataset.send;
      const message = buildMessage();

      if (action === "whatsapp") {
        if (!whatsapp) {
          status.textContent = "The WhatsApp number has not been added yet, so nothing was sent. Use Copy message to keep your text.";
          return;
        }
        window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener");
        status.textContent = "Opening WhatsApp. Your message is not sent until you press send there.";
      } else if (action === "email") {
        if (!email) {
          status.textContent = "The email address has not been added yet, so nothing was sent. Use Copy message to keep your text.";
          return;
        }
        window.location.href = "mailto:" + email +
          "?subject=" + encodeURIComponent("Website enquiry: " + topicField.value) +
          "&body=" + encodeURIComponent(message);
        status.textContent = "Opening your email app. Your message is not sent until you press send there.";
      } else {
        copyText(message)
          .then(() => { status.textContent = "Message copied. It has not been sent."; })
          .catch(() => { status.textContent = "Copying is blocked in this browser. Select your message text and copy it manually."; });
      }
    });
  });
  form.addEventListener("submit", (event) => event.preventDefault());

  /* ---------- Floating particles behind the hero ---------- */
  const canvas = $("#particles");
  const context = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  if (context) {
    const colours = ["rgba(17,112,91,0.28)", "rgba(244,178,62,0.5)", "rgba(12,59,51,0.18)"];
    let particles = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let previous = 0;
    let onScreen = true;

    function draw() {
      context.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        context.beginPath();
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.ring) {
          context.strokeStyle = p.colour;
          context.lineWidth = 1.5;
          context.stroke();
        } else {
          context.fillStyle = p.colour;
          context.fill();
        }
      });
    }

    function resize() {
      const box = canvas.getBoundingClientRect();
      /* Phone address bars change the height while scrolling; keep particles steady */
      const widthChanged = Math.round(box.width) !== Math.round(width);
      width = box.width;
      height = box.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (widthChanged || !particles.length) {
        const total = Math.min(42, Math.round(width / 28));
        particles = Array.from({ length: total }, (_, i) => {
          const ring = i % 6 === 0;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: ring ? 5 + Math.random() * 4 : 1.5 + Math.random() * 2.5,
            ring: ring,
            colour: colours[i % colours.length],
            vx: (Math.random() - 0.5) * 8,
            vy: -(4 + Math.random() * 10)
          };
        });
      }
      draw();
    }

    function animate(time) {
      const delta = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      particles.forEach((p) => {
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
      });
      draw();
      frameId = window.requestAnimationFrame(animate);
    }

    function updateAnimation() {
      window.cancelAnimationFrame(frameId);
      previous = 0;
      if (onScreen && !document.hidden && !motionQuery.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });
    document.addEventListener("visibilitychange", updateAnimation);
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", updateAnimation);
    if (hasObserver) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        updateAnimation();
      }).observe(canvas);
    }
    resize();
    updateAnimation();
  }
})();
