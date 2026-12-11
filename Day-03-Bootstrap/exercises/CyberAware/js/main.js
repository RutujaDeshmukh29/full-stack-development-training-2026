/* ==========================================================================
   CYBERAWARE CURSOR-REACTIVE CINEMATIC ENGINE (VANILLA JS)
   - Boot Curtain & Scroll Progress Laser
   - Global Cursor-Reactive Neural Mesh Canvas
   - Precision HUD Reticle, Magnetic Buttons & 3D Parallax Tilt
   - One-by-One Choreographed Scroll Reveal Cascade
   - 3D Projected Wireframe Globe + Text Scramble + Count-Up Stats
   - Interactive Attack Kill-Chain, Threat Modal & Password Strength Lab
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  initBootCurtain(prefersReducedMotion);
  initScrollProgress();
  initMobileNav();
  initSequentialScrollReveals(prefersReducedMotion);
  initActiveNavTracking();
  initCountUpStats(prefersReducedMotion);
  initTextScramble(prefersReducedMotion);
  initGlobalReactiveMesh(prefersReducedMotion, isTouchDevice);
  initPrecisionCursorAndParallax(prefersReducedMotion, isTouchDevice);
  initSpotlightAndTiltCards(prefersReducedMotion, isTouchDevice);
  initBlockClickFeedback();
  initMagneticButtons(prefersReducedMotion, isTouchDevice);
  initHero3DGlobeCanvas(prefersReducedMotion);
  initKillChainTabs();
  initThreatModal();
  initPasswordLab();
});

/* --------------------------------------------------------------------------
   1. CINEMATIC BOOT CURTAIN
   -------------------------------------------------------------------------- */
function initBootCurtain(prefersReducedMotion) {
  const curtain = document.getElementById("bootCurtain");
  if (!curtain) return;

  if (prefersReducedMotion) {
    curtain.classList.add("is-done");
    return;
  }

  window.setTimeout(() => {
    curtain.classList.add("is-done");
  }, 760);
}

/* --------------------------------------------------------------------------
   2. TOP SCROLL PROGRESS LASER
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgressBar");
  if (!bar) return;

  const updateBar = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("navToggleBtn");
  const primaryNav = document.getElementById("primaryNav");
  if (!navToggle || !primaryNav) return;

  const closeMenu = () => {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. ONE-BY-ONE CHOREOGRAPHED SCROLL REVEALS
   Each element entering the viewport receives a staggered delay so items
   reveal sequentially rather than all popping in at once.
   -------------------------------------------------------------------------- */
function initSequentialScrollReveals(prefersReducedMotion) {
  const elements = document.querySelectorAll(".reveal-seq");
  if (!elements.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  let nextAvailableTime = 0;
  const stepGapMs = 110;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      const now = performance.now();
      if (nextAvailableTime < now) {
        nextAvailableTime = now;
      }

      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      visibleEntries.forEach((entry) => {
        const el = entry.target;
        const delayMs = Math.min(Math.max(0, Math.round(nextAvailableTime - now)), 550);
        nextAvailableTime += stepGapMs;

        el.style.willChange = "transform, opacity";
        el.style.setProperty("--seq-delay", `${delayMs}ms`);

        window.requestAnimationFrame(() => {
          el.classList.add("is-visible");
        });

        el.addEventListener(
          "transitionend",
          () => {
            el.style.willChange = "auto";
          },
          { once: true }
        );

        obs.unobserve(el);
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -45px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. ACTIVE NAVIGATION LINK HIGHLIGHTING
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  if (!navLinks.length || !sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
      });
    },
    { threshold: 0.28 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   6. TELEMETRY COUNT-UP NUMBERS
   -------------------------------------------------------------------------- */
function initCountUpStats(prefersReducedMotion) {
  const counters = document.querySelectorAll(".count-up[data-target]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target) || 0;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 1150;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. KINETIC TEXT SCRAMBLE EFFECT
   -------------------------------------------------------------------------- */
function initTextScramble(prefersReducedMotion) {
  const targets = document.querySelectorAll(".scramble-text[data-scramble]");
  if (!targets.length || prefersReducedMotion) return;

  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";

  const scrambleElement = (el) => {
    const finalText = el.dataset.scramble || el.textContent;
    let iteration = 0;

    const timer = window.setInterval(() => {
      el.textContent = finalText
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "/") return char;
          if (idx < iteration) return finalText[idx];
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");

      iteration += 1.1;
      if (iteration >= finalText.length) {
        el.textContent = finalText;
        window.clearInterval(timer);
      }
    }, 26);
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach(scrambleElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrambleElement(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   8. GLOBAL CURSOR-REACTIVE NEURAL CONSTELLATION CANVAS
   Particles drift across the viewport, gently evade the cursor, glow brighter
   near the pointer, and form dynamic cyan links to the cursor itself.
   -------------------------------------------------------------------------- */
function initGlobalReactiveMesh(prefersReducedMotion, isTouchDevice) {
  const canvas = document.getElementById("globalMeshCanvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  const nodeCount = window.innerWidth < 768 ? 26 : 56;
  let nodes = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  const createNodes = () => {
    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 1.6 + 0.9
    }));
  };

  if (!isTouchDevice) {
    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });

    document.addEventListener("mouseleave", () => {
      pointer.active = false;
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      // Cursor interaction: gentle repulsion + bright cyan link
      let nearCursor = 0;
      if (pointer.active) {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const interactRadius = 175;

        if (dist < interactRadius && dist > 0.1) {
          nearCursor = 1 - dist / interactRadius;
          const push = nearCursor * 0.75;
          n.x += (dx / dist) * push;
          n.y += (dy / dist) * push;

          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(54, 184, 255, ${nearCursor * 0.42})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      // Draw particle node
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.size + nearCursor * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(54, 184, 255, ${0.24 + nearCursor * 0.55})`;
      ctx.fill();

      // Connect nearby nodes
      for (let j = i + 1; j < nodes.length; j += 1) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(23, 107, 206, ${(1 - dist / 135) * 0.16})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }

    animId = window.requestAnimationFrame(draw);
  };

  resize();
  createNodes();
  draw();

  window.addEventListener("resize", () => {
    if (animId) window.cancelAnimationFrame(animId);
    resize();
    createNodes();
    draw();
  });
}

/* --------------------------------------------------------------------------
   9. AMBIENT CURSOR AURA & HERO PARALLAX
   -------------------------------------------------------------------------- */
function initPrecisionCursorAndParallax(prefersReducedMotion, isTouchDevice) {
  if (prefersReducedMotion || isTouchDevice) return;

  const aura = document.getElementById("cursorAura");
  const coordsReadout = document.getElementById("cursorCoordsReadout");
  const parallaxLayers = document.querySelectorAll("[data-parallax]");

  window.addEventListener("mousemove", (e) => {
    const targetX = e.clientX;
    const targetY = e.clientY;

    if (aura) {
      aura.style.opacity = "1";
      aura.style.left = `${targetX}px`;
      aura.style.top = `${targetY}px`;
    }
    if (coordsReadout) {
      coordsReadout.innerHTML = `<span>TRACK // X:${Math.round(targetX)} Y:${Math.round(targetY)}</span>`;
    }

    const normX = targetX / window.innerWidth - 0.5;
    const normY = targetY / window.innerHeight - 0.5;
    parallaxLayers.forEach((layer) => {
      const factor = Number(layer.dataset.parallax) || 0;
      const moveX = normX * factor * 1400;
      const moveY = normY * factor * 1400;
      layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
  });

  document.addEventListener("mouseleave", () => {
    if (aura) aura.style.opacity = "0";
  });
}

/* --------------------------------------------------------------------------
   9B. SMOOTH BLOCK CLICK COLOR TRANSITION
   -------------------------------------------------------------------------- */
function initBlockClickFeedback() {
  const blocks = document.querySelectorAll(".glass-card, .telemetry-cell, .url-part");
  if (!blocks.length) return;

  blocks.forEach((block) => {
    if (block.classList.contains("modal-dialog")) return;

    block.addEventListener("click", (event) => {
      // Avoid toggling when typing inside an input
      if (event.target.closest("input")) return;

      const wasClicked = block.classList.contains("is-clicked");
      blocks.forEach((item) => item.classList.remove("is-clicked"));
      if (!wasClicked) {
        block.classList.add("is-clicked");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. CURSOR SPOTLIGHT & 3D TILT ON CARDS + HERO SHIELD
   -------------------------------------------------------------------------- */
function initSpotlightAndTiltCards(prefersReducedMotion, isTouchDevice) {
  if (prefersReducedMotion || isTouchDevice) return;

  // Cursor-tracked glowing border & radial spotlight on every spotlight-card
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // Strong 3D tilt on Hero Holographic Shield (reacts across the entire hero section)
  const heroSection = document.getElementById("home");
  const heroShield = document.getElementById("heroShieldCard");
  if (heroSection && heroShield) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroShield.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 22}deg)`;
    });

    heroSection.addEventListener("mouseleave", () => {
      heroShield.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // Interactive 3D tilt on Threat & Habit cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* --------------------------------------------------------------------------
   11. MAGNETIC BUTTON PULL ON CURSOR HOVER
   -------------------------------------------------------------------------- */
function initMagneticButtons(prefersReducedMotion, isTouchDevice) {
  if (prefersReducedMotion || isTouchDevice) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* --------------------------------------------------------------------------
   12. 3D PROJECTED WIREFRAME GLOBE IN HERO (VANILLA CANVAS 3D)
   -------------------------------------------------------------------------- */
function initHero3DGlobeCanvas(prefersReducedMotion) {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationFrameId = null;
  let angleY = 0;
  let mouseOffsetX = 0;
  let mouseOffsetY = 0;

  const sphereCount = window.innerWidth < 768 ? 55 : 95;
  const spherePoints = Array.from({ length: sphereCount }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / sphereCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta)
    };
  });

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(rect.width, 1);
    height = canvas.height = Math.max(rect.height, 1);
  };

  window.addEventListener("mousemove", (e) => {
    if (prefersReducedMotion) return;
    mouseOffsetX = (e.clientX / window.innerWidth - 0.5) * 0.75;
    mouseOffsetY = (e.clientY / window.innerHeight - 0.5) * 0.55;
  });

  const renderFrame = () => {
    ctx.clearRect(0, 0, width, height);

    const cx = width > 960 ? width * 0.72 : width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(width, height) * 0.44;

    if (!prefersReducedMotion) {
      angleY += 0.004;
    }

    const rotY = angleY + mouseOffsetX;
    const rotX = 0.22 + mouseOffsetY;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const projected = spherePoints.map((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const scale = 2.4 / (2.4 - z2);
      return {
        sx: cx + x1 * radius * scale * 0.56,
        sy: cy + y2 * radius * scale * 0.56,
        depth: z2
      };
    });

    for (let i = 0; i < projected.length; i += 1) {
      const a = projected[i];
      if (a.depth < -0.35) continue;

      for (let j = i + 1; j < projected.length; j += 1) {
        const b = projected[j];
        if (b.depth < -0.35) continue;

        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < radius * 0.35) {
          const alpha = (1 - dist / (radius * 0.35)) * 0.26 * ((a.depth + 1.2) / 2.2);
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.strokeStyle = `rgba(54, 184, 255, ${Math.max(0.03, alpha)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const dotAlpha = Math.max(0.14, (a.depth + 1) * 0.36);
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, a.depth > 0 ? 2.2 : 1.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(54, 184, 255, ${dotAlpha})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }
  };

  resize();
  renderFrame();

  window.addEventListener("resize", () => {
    if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    resize();
    renderFrame();
  });
}

/* --------------------------------------------------------------------------
   13. INTERACTIVE 5-STAGE CYBER ATTACK KILL CHAIN
   -------------------------------------------------------------------------- */
const KILLCHAIN_STAGES = {
  recon: {
    label: "Stage 01 // Reconnaissance",
    title: "Gathering Public Clues",
    attacker:
      "Attackers scan leaked breach databases and public social media profiles for your email, phone number, workplace, and trusted services so their upcoming message feels tailored to you.",
    defense:
      "Keep personal profiles private, avoid sharing phone numbers or birthdates publicly, and monitor email breach exposure via Have I Been Pwned."
  },
  lure: {
    label: "Stage 02 // Lure & Delivery",
    title: "Creating Urgency or Curiosity",
    attacker:
      "Using spoofed display names and lookalike domains, the attacker sends an urgent security warning, fake invoice, or too-good-to-be-true job offer by email, SMS, or messaging app.",
    defense:
      "Pause whenever a message creates panic or artificial deadlines ('within 2 hours'). Always verify the sender domain after the '@' symbol."
  },
  trap: {
    label: "Stage 03 // Credential Trap",
    title: "Cloned Portals & Malicious Payloads",
    attacker:
      "Clicking the deceptive link opens an identical fake login page that captures your password and OTP—or downloads an executable attachment carrying spyware or ransomware.",
    defense:
      "Inspect the true domain before the first '/' in every URL, never open unexpected .exe/.zip files, and use a password manager (it will not autofill on fake domains!)."
  },
  escalation: {
    label: "Stage 04 // Account Takeover",
    title: "Locking Out the Victim",
    attacker:
      "Once inside, the attacker changes recovery settings, creates hidden email forwarding rules, and tries the same password on your banking, cloud, and social accounts.",
    defense:
      "Enable app-based 2FA or hardware passkeys and never reuse passwords across websites—containment stops one compromised password from spreading."
  },
  impact: {
    label: "Stage 05 // Exfiltration & Fraud",
    title: "Data Theft or Financial Loss",
    attacker:
      "The attacker drains connected wallets, sends phishing messages from your hijacked account to your contacts, or locks your device files demanding ransom.",
    defense:
      "Keep regular offline 3-2-1 backups, revoke all active sessions immediately if compromised, and alert your bank or IT support without delay."
  }
};

function initKillChainTabs() {
  const tabs = document.querySelectorAll(".killchain-tab[data-stage]");
  const labelEl = document.getElementById("kcStageLabel");
  const titleEl = document.getElementById("kcTitle");
  const attackerEl = document.getElementById("kcAttackerDesc");
  const defenseEl = document.getElementById("kcDefenseDesc");

  if (!tabs.length || !labelEl || !titleEl || !attackerEl || !defenseEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const stage = KILLCHAIN_STAGES[tab.dataset.stage];
      if (!stage) return;

      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      labelEl.textContent = stage.label;
      titleEl.textContent = stage.title;
      attackerEl.textContent = stage.attacker;
      defenseEl.textContent = stage.defense;
    });
  });
}

/* --------------------------------------------------------------------------
   14. THREAT DETAILS MODAL
   -------------------------------------------------------------------------- */
const THREAT_DETAILS = {
  phishing: {
    tag: "Threat 01 // Social Engineering",
    title: "Phishing Attacks",
    summary:
      "Phishing uses deceptive emails, SMS (smishing), or voice calls (vishing) disguised as trusted banks, delivery carriers, or cloud providers to steal credentials and one-time passcodes.",
    signs: [
      "Lookalike sender domains (e.g., paypa1-support.com instead of paypal.com).",
      "Manufactured urgency such as 'Account suspended in 2 hours' to discourage verification.",
      "Unfamiliar URLs requesting login credentials, PINs, or payment updates."
    ],
    prevention: [
      "Never sign in via links inside unexpected messages—open a new tab and type the official URL.",
      "Enable app-based Two-Factor Authentication (2FA) or FIDO2 passkeys.",
      "Inspect the domain directly after 'https://' and before the first '/'."
    ]
  },
  malware: {
    tag: "Threat 02 // Malicious Software",
    title: "Malware & Ransomware",
    summary:
      "Malware includes trojans, spyware, and ransomware concealed in cracked software, fake browser updates, or email attachments that hijack devices or encrypt personal files for ransom.",
    signs: [
      "Unexpected .exe, .zip, .iso, or macro-enabled Office documents from unknown contacts.",
      "Scareware pop-ups claiming your system is infected and prompting an urgent download.",
      "Unexplained CPU spikes, disabled security settings, or encrypted file extensions."
    ],
    prevention: [
      "Download software exclusively from official vendor domains or verified app stores.",
      "Keep your OS, browser, and endpoint security definitions updated automatically.",
      "Maintain offline or immutable cloud backups of critical files (3-2-1 backup strategy)."
    ]
  },
  identity: {
    tag: "Threat 03 // Credential & Data Abuse",
    title: "Identity Theft",
    summary:
      "Attackers combine leaked database passwords with overshared personal details to run credential-stuffing attacks, hijack email accounts, or open fraudulent financial lines.",
    signs: [
      "Password reset emails or 2FA verification prompts you did not initiate.",
      "Unfamiliar login locations, sent emails, or bank alerts on active accounts.",
      "Your email address appearing in public breach monitoring notifications."
    ],
    prevention: [
      "Use a unique, randomly generated passphrase for every single website.",
      "Check breach exposure regularly via Have I Been Pwned and rotate compromised passwords.",
      "Restrict public visibility of birthdates, phone numbers, and government ID photos."
    ]
  },
  scams: {
    tag: "Threat 04 // Financial Deception",
    title: "Online Scams",
    summary:
      "Online scams span fake remote jobs, investment promises, marketplace overpayment tricks, and bogus tech-support calls designed to pressure victims into fast, irreversible payments.",
    signs: [
      "Guaranteed high returns, free giveaways, or instant job offers requiring upfront fees.",
      "Requests to pay via gift cards, cryptocurrency, or unverified instant transfers.",
      "Pressure to install remote desktop software or keep transactions secret."
    ],
    prevention: [
      "Verify organizations, recruiters, and merchants independently before transferring funds.",
      "Never grant remote screen control to unsolicited 'support agents'.",
      "Slow down whenever someone insists on immediate payment—legitimate services allow verification."
    ]
  }
};

function initThreatModal() {
  const backdrop = document.getElementById("threatModalBackdrop");
  const closeBtn = document.getElementById("modalCloseBtn");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalSigns = document.getElementById("modalSigns");
  const modalPrevention = document.getElementById("modalPrevention");
  const threatCards = document.querySelectorAll(".threat-card");

  if (!backdrop || !closeBtn) return;

  let lastTrigger = null;

  const populateList = (listEl, items) => {
    listEl.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      listEl.appendChild(li);
    });
  };

  const openModal = (threatKey, triggerEl) => {
    const data = THREAT_DETAILS[threatKey];
    if (!data) return;

    lastTrigger = triggerEl || null;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    populateList(modalSigns, data.signs);
    populateList(modalPrevention, data.prevention);

    backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  threatCards.forEach((card) => {
    const key = card.dataset.threat;
    const btn = card.querySelector("[data-threat-trigger]");

    card.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-threat-trigger]") || btn || card;
      openModal(key, trigger);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdrop.classList.contains("hidden")) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   15. INTERACTIVE CLIENT-SIDE PASSWORD STRENGTH & ENTROPY LAB
   -------------------------------------------------------------------------- */
function initPasswordLab() {
  const input = document.getElementById("pwLabInput");
  const badge = document.getElementById("pwStrengthBadge");
  const meterFill = document.getElementById("pwMeterFill");
  const entropyText = document.getElementById("pwEntropyText");
  const crackText = document.getElementById("pwCrackText");
  const checksList = document.getElementById("pwChecksList");
  const presetChips = document.querySelectorAll(".preset-chip[data-sample]");

  if (!input || !badge || !meterFill || !entropyText || !crackText || !checksList) return;

  const analyzePassword = (value) => {
    const checks = {
      length: value.length >= 12,
      upper: /[A-Z]/.test(value),
      lower: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      symbol: /[^A-Za-z0-9]/.test(value)
    };

    checksList.querySelectorAll("li[data-check]").forEach((li) => {
      li.classList.toggle("met", Boolean(checks[li.dataset.check]));
    });

    if (!value) {
      badge.textContent = "AWAITING INPUT";
      badge.style.color = "var(--accent-cyan)";
      meterFill.style.width = "0%";
      entropyText.textContent = "0 bits";
      crackText.textContent = "—";
      return;
    }

    let poolSize = 0;
    if (checks.lower) poolSize += 26;
    if (checks.upper) poolSize += 26;
    if (checks.number) poolSize += 10;
    if (checks.symbol) poolSize += 32;

    const entropy = Math.round(value.length * Math.log2(Math.max(poolSize, 1)));
    entropyText.textContent = `${entropy} bits`;

    if (entropy < 40) {
      badge.textContent = "WEAK";
      badge.style.color = "#FCA5A5";
      meterFill.style.width = "24%";
      meterFill.style.backgroundColor = "#EF4444";
      crackText.textContent = "Seconds to minutes";
    } else if (entropy < 60) {
      badge.textContent = "MODERATE";
      badge.style.color = "#FCD34D";
      meterFill.style.width = "52%";
      meterFill.style.backgroundColor = "#F59E0B";
      crackText.textContent = "Hours to days";
    } else if (entropy < 80) {
      badge.textContent = "STRONG";
      badge.style.color = "var(--accent-cyan)";
      meterFill.style.width = "78%";
      meterFill.style.backgroundColor = "#36B8FF";
      crackText.textContent = "Years";
    } else {
      badge.textContent = "EXCELLENT";
      badge.style.color = "#86EFAC";
      meterFill.style.width = "100%";
      meterFill.style.backgroundColor = "#22C55E";
      crackText.textContent = "Centuries+";
    }
  };

  input.addEventListener("input", () => analyzePassword(input.value));

  presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.sample || "";
      analyzePassword(input.value);
    });
  });
}
