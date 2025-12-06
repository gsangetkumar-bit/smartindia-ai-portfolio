const navLinks = document.querySelector('.nav-links');
const mobileBtn = document.querySelector('.mobile-btn');

if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// --------------------------
// Smooth Scrolling for all anchor links
// --------------------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --------------------------
// Auto Active Navigation
// --------------------------
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// --------------------------
// Fade-in Animation on Scroll
// --------------------------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll("section, .card").forEach(el => observer.observe(el));

// --------------------------
// Scroll to Top Button
// --------------------------
const topBtn = document.createElement("button");
topBtn.textContent = "↑";
topBtn.className = "scroll-top-btn";
document.body.appendChild(topBtn);

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});