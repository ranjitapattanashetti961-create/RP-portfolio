document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. SCROLL PROGRESS BAR
     ========================================= */
  const scrollProgress = document.getElementById("scrollProgress");

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  /* =========================================
     2. MOBILE NAVIGATION DRAWER
     ========================================= */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !navLinks.classList.contains("open");
    navLinks.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  };

  hamburger.addEventListener("click", () => toggleMenu());
  navItems.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  /* =========================================
     3. ACTIVE NAV HIGHLIGHTING ON SCROLL
     ========================================= */
  const sections = document.querySelectorAll("section[id]");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));

  /* =========================================
     4. SCROLL REVEAL & STAT COUNTERS
     ========================================= */
  const revealElements = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".counter");
  let countersAnimated = false;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const pad = el.dataset.pad === "true";
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = pad ? String(current).padStart(2, "0") : String(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = pad ? String(target).padStart(2, "0") : String(target);
      }
    };

    requestAnimationFrame(step);
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          if (entry.target.classList.contains("stats-grid") && !countersAnimated) {
            countersAnimated = true;
            counters.forEach(animateCounter);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* =========================================
     5. INTERACTIVE CODE RUNNER (builder.js)
     ========================================= */
  const runCodeBtn = document.getElementById("runCodeBtn");
  const clearTerminalBtn = document.getElementById("clearTerminalBtn");
  const terminalOutput = document.getElementById("terminalOutput");
  let typingTimer = null;

  const outputLines = [
    "> node builder.js",
    "Initializing profile...",
    'Name     : "Pradeep S Shingri"',
    'Location : "Gajendragada, India"',
    'Focus    : ["Web Apps", "C/C++ & Python", "UI/UX Craft"]',
    'Flagship : "SmartPrint – PrintEase"',
    "Status   : READY_FOR_OPPORTUNITIES (openToWork: true)",
    "Process exited with code 0."
  ].join("\n");

  runCodeBtn.addEventListener("click", () => {
    if (typingTimer) clearInterval(typingTimer);
    terminalOutput.textContent = "";
    runCodeBtn.disabled = true;
    runCodeBtn.textContent = "Running...";

    let i = 0;
    typingTimer = setInterval(() => {
      terminalOutput.textContent += outputLines[i];
      i++;
      if (i >= outputLines.length) {
        clearInterval(typingTimer);
        runCodeBtn.disabled = false;
        runCodeBtn.textContent = "▶ Run";
      }
    }, 16);
  });

  clearTerminalBtn.addEventListener("click", () => {
    if (typingTimer) clearInterval(typingTimer);
    runCodeBtn.disabled = false;
    runCodeBtn.textContent = "▶ Run";
    terminalOutput.innerHTML = '<span class="muted">// Click "▶ Run" to execute builder.js</span>';
  });

  /* =========================================
     6. DYNAMIC PROJECT FILTERING
     ========================================= */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = card.dataset.categories.split(" ");
        const matches = selected === "all" || categories.includes(selected);

        card.classList.add("is-fading");

        setTimeout(() => {
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            requestAnimationFrame(() => card.classList.remove("is-fading"));
          }
        }, 180);
      });
    });
  });

  /* =========================================
     7. COPY EMAIL WITH FEEDBACK
     ========================================= */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const email = "shingripradeep@gmail.com";

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    copyEmailBtn.textContent = "COPIED ✓";
    setTimeout(() => {
      copyEmailBtn.textContent = "COPY EMAIL";
    }, 2200);
  });
});
