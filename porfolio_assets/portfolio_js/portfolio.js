// Navbar
document.addEventListener("DOMContentLoaded", function () {
  const toggler = document.querySelector(".navbar-toggler");
  const menu = document.querySelector("#navbarNav");

  // 1. Toggle function
  toggler.addEventListener("click", function (e) {
    e.stopPropagation();
    menu.classList.toggle("show");
    toggler.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  window.addEventListener("click", function (e) {
    if (
      menu.classList.contains("show") &&
      !menu.contains(e.target) &&
      !toggler.contains(e.target)
    ) {
      closeMenu();
    }
  });

  function closeMenu() {
    menu.classList.remove("show");
    toggler.classList.remove("active");
  }
});

// Navbar Active
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function updateActiveNav() {
    let current = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  updateActiveNav();
  window.addEventListener("scroll", updateActiveNav);
});

// TypeWriter
const typewriterRoles = [
  "I am a Student.",
  "Welcome to my portfolio.",
  "Striving to be better every day.",
];

const typewriterEl = document.getElementById("typewriter-text");
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function runTypewriter() {
  const currentText = typewriterRoles[roleIdx];

  if (!deleting) {
    typewriterEl.textContent = currentText.slice(0, charIdx + 1);
    charIdx++;

    if (charIdx === currentText.length) {
      deleting = true;
      setTimeout(runTypewriter, 1300);
      return;
    }
  } else {
    typewriterEl.textContent = currentText.slice(0, charIdx - 1);
    charIdx--;

    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % typewriterRoles.length;
    }
  }

  const typingSpeed = deleting ? 50 : 90;
  setTimeout(runTypewriter, typingSpeed);
}

runTypewriter();

// Skill tab
const skillTabs = document.querySelectorAll(".skill-tab");
const skillGrids = document.querySelectorAll(".skills-grid");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = "tab-" + tab.getAttribute("data-tab");
    const targetGrid = document.getElementById(targetId);

    if (!targetGrid) return;

    skillTabs.forEach((t) => t.classList.remove("active"));
    skillGrids.forEach((g) => g.classList.remove("active"));

    tab.classList.add("active");
    targetGrid.classList.add("active");
  });
});


// Contact Form Submit (AJAX)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formStatus.classList.add("show");
    formStatus.textContent = "Sending message...";
    formStatus.style.color = "#00d2d3";

    const formData = new FormData(contactForm);

    fetch("https://web3forms.com", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          formStatus.textContent = "Message sent successfully!";
          formStatus.style.color = "#1dd1a1";
          contactForm.reset();

          setTimeout(() => {
            formStatus.classList.remove("show");
          }, 5000);
        } else {
          formStatus.textContent = "Something went wrong. Please try again.";
          formStatus.style.color = "#ff6b6b";
        }
      })
      .catch(() => {
        formStatus.textContent = "Network error! Please try again.";
        formStatus.style.color = "#ff6b6b";
      });
  });
}
