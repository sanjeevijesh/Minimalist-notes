// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navMenu.contains(event.target);
      const isClickOnHamburger = hamburger.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
  // Toggle RTL (can be triggered later from settings)
function enableRTL(enable) {
  document.documentElement.setAttribute("dir", enable ? "rtl" : "ltr");
}
// Toggle background when Home clicked
document.querySelectorAll('a[href="home-page-1.html"]').forEach(link => {
  link.addEventListener("click", function (e) {
    if (window.location.pathname.includes("home-page-1.html")) {
      e.preventDefault();
      document.body.classList.toggle("bg-alt");
      document.body.classList.toggle("bg-default");

      // persist across pages
      localStorage.setItem("bgMode",
        document.body.classList.contains("bg-alt") ? "alt" : "default");
    }
  });
});

// Apply saved background on all pages
window.addEventListener("DOMContentLoaded", () => {
  const mode = localStorage.getItem("bgMode");
  if (mode === "alt") {
    document.body.classList.remove("bg-default");
    document.body.classList.add("bg-alt");
  }
});


});
