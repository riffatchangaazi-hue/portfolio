/* ==========================================================================
   1. PROJECTS DATA ARRAY (CUSTOMIZE YOUR PROJECTS HERE!)
   ==========================================================================
   HOW TO ADD OR EDIT PROJECTS:
   - Copy one of the objects inside the `projects` array below.
   - Update `title`, `description`, `techStack` (list of strings),
     `liveLink` (URL to hosted demo or "#"), and `repoLink` (GitHub URL).
   ========================================================================== */
const projects = [
  {
    title: "Explore the World",
    description: "A beautiful and interactive travel website designed to explore amazing destinations around the world, featuring stunning visuals, travel packages, and a user-freindly layout to inspire unforgettable journeys.",
    techStack: ["HTML5", "CSS3", "JavaScript", "AI Workflows"],
    liveLink: "https://riffatchangaazi-hue.github.io/portfolio/explore-the-world.html",
    repoLink: ""
  },
  {
    title: "Flip Card",
    description:
      "An interactive flip card project featuring smooth hover animations that reveal hidden content, combining creative design with CSS transitions and interactive web elements..",
    techStack: ["C++", "OOP", "File Handling", "Algorithms"],
    liveLink: "https://riffatchangaazi-hue.github.io/portfolio/Flip.html",
    repoLink: ""
  },
    {
  title: "ShopEase",
  description: "A stylish and responsive e-commerce website designed to provide a seamless online shopping experience, featuring an organized product display, modern interface, interactive elements, and easy navigation for browsing and exploring products.",
  techStack: ["HTML5", "CSS3", "Vanilla JS", "PHP/MySQL"],
  liveLink: "https://rrh.rf.gd/",
  repoLink: ""
}
  
];

/* ==========================================================================
   2. DYNAMICALLY RENDER PROJECTS INTO THE DOM
   ========================================================================== */
function renderProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card glass-card reveal hover-target">
        <div>
          <div class="project-top">
            <div class="folder-icon">
              <i class="fa-regular fa-folder-open"></i>
            </div>
            <div class="project-links">
              <a href="${project.repoLink}" rel="noopener noreferrer" aria-label="GitHub Repository" title="Source Code">
                <i class="fa-brands fa-github"></i>
              </a>
              <a href="${project.liveLink}" rel="noopener noreferrer" aria-label="Live Demo" title="Live Demo">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
        </div>

        <div class="project-tech">
          ${project.techStack
            .map((tech) => `<span class="tech-badge">${tech}</span>`)
            .join("")}
        </div>
      </article>
    `
    )
    .join("");
}

/* ==========================================================================
   3. HERO TYPING / ERASING ROLE EFFECT
   ========================================================================== */
function initTypingEffect() {
  const typedElement = document.getElementById("typed-role");
  if (!typedElement) return;

  const roles = ["AI Student", "Web Developer", "C++ Programmer", "Problem Solver"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 55 : 105;

    // Pause when word is fully typed
    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(typeLoop, typeSpeed);
  }

  typeLoop();
}

/* ==========================================================================
   4. CUSTOM SMOOTH TRAILING CURSOR (requestAnimationFrame)
   ========================================================================== */
function initCustomCursor() {
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");

  // Disable on touch devices
  if (!cursorDot || !cursorRing || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Central dot tracks cursor immediately
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Smooth spring lag for outer ring
  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Event delegation so dynamically rendered project cards also trigger cursor hover
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .hover-target")) {
      cursorDot.classList.add("cursor-hover");
      cursorRing.classList.add("cursor-hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .hover-target")) {
      cursorDot.classList.remove("cursor-hover");
      cursorRing.classList.remove("cursor-hover");
    }
  });
}

/* ==========================================================================
   5. SCROLL-DRIVEN HORIZONTAL MARQUEE (EDUCATION SECTION)
   ========================================================================== */
function initScrollMarquee() {
  const educationSection = document.getElementById("education");
  const track1 = document.getElementById("marqueeTrack1");
  const track2 = document.getElementById("marqueeTrack2");

  if (!educationSection || !track1 || !track2) return;

  window.addEventListener(
    "scroll",
    () => {
      const rect = educationSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Only calculate translation when section is near or inside viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrollProgress = (windowHeight - rect.top) * 0.28;
        track1.style.transform = `translateX(-${scrollProgress}px)`;
        track2.style.transform = `translateX(${scrollProgress - 350}px)`;
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   6. SCROLL-TRIGGERED REVEAL ANIMATIONS (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target); // Animate once cleanly
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   7. MOBILE HAMBURGER NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

/* ==========================================================================
   8. INITIALIZE ALL MODULES ON DOM READY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderProjects();     // 1. Build project cards first so observer detects them
  initTypingEffect();   // 2. Start Hero typing loop
  initCustomCursor();   // 3. Start custom trailing cursor
  initScrollMarquee();  // 4. Bind scroll-driven horizontal text
  initScrollReveal();   // 5. Observe elements for fade-up reveal
  initMobileNav();      // 6. Setup mobile menu toggle
});
