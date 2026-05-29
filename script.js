/* ===== TYPING EFFECT ===== */
const phrases = [
  "full-stack systems.",
  "Laravel web apps.",
  "Flutter mobile apps.",
  ".NET desktop apps.",
  "digital products.",
  "clean architecture."
];
const typingEl = document.getElementById("typingText");
let phraseIdx = 0, charIdx = 0, deleting = false;

function type() {
  const current = phrases[phraseIdx];
  typingEl.textContent = deleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);

  if (!deleting && charIdx > current.length) {
    setTimeout(() => { deleting = true; type(); }, 2000);
    return;
  }
  if (deleting && charIdx < 0) {
    deleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
  }
  setTimeout(type, deleting ? 40 : 80);
}
type();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 50);
  lastScroll = y;

  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (y / height) * 100;
  if (scrollProgress) scrollProgress.style.width = scrolled + "%";
});

/* ===== MOBILE NAV TOGGLE ===== */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll(".section, .hero");
const navLinkEls = document.querySelectorAll(".nav-link");

function updateActiveNav() {
  let current = "";
  sections.forEach(s => {
    const top = s.offsetTop - 120;
    if (window.scrollY >= top) current = s.id;
  });
  navLinkEls.forEach(l => {
    l.classList.toggle("active", l.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", updateActiveNav);

/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
reveals.forEach(el => revealObserver.observe(el));

/* ===== STAT COUNTER ANIMATION ===== */
const stats = document.querySelectorAll(".stat-number[data-target]");
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = +e.target.dataset.target;
        let count = 0;
        const step = Math.max(1, Math.floor(target / 30));
        const timer = setInterval(() => {
          count += step;
          if (count >= target) { count = target; clearInterval(timer); }
          e.target.textContent = count;
        }, 50);
        statObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);
stats.forEach(el => statObserver.observe(el));

/* ===== CURSOR GLOW ===== */
const cursorGlow = document.getElementById("cursorGlow");
if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

/* ===== SMOOTH SCROLL POLYFILL FOR BUTTONS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ===== PROJECT FILTERING ===== */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const miniProjects = document.querySelectorAll(".mini-project");
const notableHeader = document.querySelector(".other-projects-header");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    projectCards.forEach(card => {
      const category = card.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        card.classList.remove("filtered-out");
      } else {
        card.classList.add("filtered-out");
      }
    });

    let visibleMini = 0;
    miniProjects.forEach(mini => {
      const category = mini.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        mini.classList.remove("filtered-out");
        visibleMini++;
      } else {
        mini.classList.add("filtered-out");
      }
    });

    if (notableHeader) {
      notableHeader.style.display = visibleMini === 0 ? "none" : "block";
    }
  });
});

/* ===== 3D TILT HOVER EFFECT ===== */
const cardElements = document.querySelectorAll(".project-card");

cardElements.forEach(card => {
  const inner = card.querySelector(".project-preview-screen");
  if (!inner) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 8; // max 8 degrees
    const rotateY = ((x - centerX) / centerX) * 8;

    inner.style.transform = `perspective(1000px) translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "perspective(1000px) translateY(0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  });
});

/* ===== TERMINAL DRAWER INTERACTIVE LOGIC ===== */
const terminalToggle = document.getElementById("terminalToggle");
const terminalDrawer = document.getElementById("terminalDrawer");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const terminalBody = document.getElementById("terminalBody");
const terminalClearBtn = document.getElementById("terminalClearBtn");
const terminalCloseBtn = document.getElementById("terminalCloseBtn");

function toggleTerminal() {
  terminalDrawer.classList.toggle("open");
  if (terminalDrawer.classList.contains("open")) {
    setTimeout(() => terminalInput.focus(), 100);
  }
}

if (terminalToggle) terminalToggle.addEventListener("click", toggleTerminal);
if (terminalCloseBtn) terminalCloseBtn.addEventListener("click", () => terminalDrawer.classList.remove("open"));
if (terminalClearBtn) {
  terminalClearBtn.addEventListener("click", () => {
    terminalOutput.innerHTML = "";
    terminalInput.focus();
  });
}

if (terminalBody) {
  terminalBody.addEventListener("click", (e) => {
    if (e.target !== terminalInput) {
      terminalInput.focus();
    }
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && terminalDrawer.classList.contains("open")) {
    terminalDrawer.classList.remove("open");
  } else if (e.key === "/" && !terminalDrawer.classList.contains("open") && document.activeElement !== terminalInput && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
    e.preventDefault();
    terminalDrawer.classList.add("open");
    setTimeout(() => terminalInput.focus(), 100);
  }
});

const commands = {
  help: () => `Available commands:
  <span class="highlight">about</span>    - Brief intro about me
  <span class="highlight">skills</span>   - List of technical capabilities
  <span class="highlight">projects</span> - View my built applications
  <span class="highlight">contact</span>  - Get social and email links
  <span class="highlight">theme</span>    - Change portfolio accent theme (usage: theme violet|cyan|green|orange)
  <span class="highlight">clear</span>    - Clear terminal screen
  <span class="highlight">exit</span>     - Close the console`,
  
  about: () => `I'm Aldren Louie L. Reyes, a multidisciplinary digital product creator and full-stack developer.
I specialize in C#/.NET, Laravel/PHP, Flutter/Dart, and Python with a strong background in hardware diagnostics.`,
  
  skills: () => `TECHNICAL SKILLS:
  • Backend: C#, .NET, ASP.NET, WinForms, PHP, Laravel, Python, Rest APIs, SignalR
  • Frontend: HTML5, CSS3, JavaScript, Flutter, Dart, Blade, Responsive Design
  • Database: MySQL, SQL Server, Firebase, SQLite
  • Tools: Git, GitHub, Visual Studio, VS Code, Android Studio, HTMX`,
  
  projects: () => `FEATURED PROJECTS:
  • LendVault - Loan management system (.NET/WinForms)
  • Keitask - Student progress tracker (Flutter/Firebase)
  • SENTINEL - Smart Incident Response System (Flutter)
  • SHS Enrollment - NextGen school admin system (Laravel/PHP)
  
  Type "projects dotnet" or "projects laravel" to filter projects on the page!`,

  contact: () => `CONTACT INFO:
  • Github: <a href="https://github.com/Sancho-soft" target="_blank">github.com/Sancho-soft</a>
  • Email: aldrenreyes@example.com`,
  
  theme: (args) => {
    const themeName = args[0] ? args[0].toLowerCase() : "";
    const body = document.body;
    body.className = body.className.replace(/\btheme-\S+/g, "");
    
    if (themeName === "cyan") {
      body.classList.add("theme-cyan");
      return { output: "Theme switched to Cyan!", type: "success" };
    } else if (themeName === "green") {
      body.classList.add("theme-green");
      return { output: "Theme switched to Green!", type: "success" };
    } else if (themeName === "orange") {
      body.classList.add("theme-orange");
      return { output: "Theme switched to Orange!", type: "success" };
    } else if (themeName === "violet" || themeName === "default" || themeName === "") {
      return { output: "Theme switched to default Violet!", type: "success" };
    } else {
      return { output: "Unknown theme. Available: violet, cyan, green, orange", type: "error" };
    }
  },

  clear: () => {
    terminalOutput.innerHTML = "";
    return null;
  },

  exit: () => {
    terminalDrawer.classList.remove("open");
    return "Goodbye!";
  }
};

if (terminalInput) {
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const inputVal = terminalInput.value.trim();
      terminalInput.value = "";
      
      if (!inputVal) return;
      
      const echoLine = document.createElement("div");
      echoLine.className = "terminal-line command-echo";
      echoLine.textContent = inputVal;
      terminalOutput.appendChild(echoLine);
      
      const parts = inputVal.split(" ");
      const cmdName = parts[0].toLowerCase();
      const args = parts.slice(1);
      
      let result = null;
      let type = "text";
      
      if (cmdName in commands) {
        const outputVal = commands[cmdName](args);
        if (outputVal === null) return;
        
        if (typeof outputVal === "object") {
          result = outputVal.output;
          type = outputVal.type;
        } else {
          result = outputVal;
        }
      } else if (cmdName === "projects" && args.length > 0) {
        const filterVal = args[0].toLowerCase();
        const matchBtn = document.querySelector(`.filter-btn[data-filter="${filterVal}"]`);
        if (matchBtn) {
          matchBtn.click();
          result = `Filtered portfolio page projects by category: ${args[0]}`;
          type = "success";
        } else {
          result = `Unknown category "${args[0]}". Try: dotnet, laravel, flutter, python`;
          type = "error";
        }
      } else {
        result = `Command not found: "${cmdName}". Type "help" to see available commands.`;
        type = "error";
      }
      
      if (result) {
        const resultLine = document.createElement("div");
        resultLine.className = `terminal-line output-${type}`;
        resultLine.innerHTML = result.replace(/\n/g, "<br>");
        terminalOutput.appendChild(resultLine);
      }
      
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  });
}
