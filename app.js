function showLoader(event, url) {
  event.preventDefault(); // stop normal navigation
  document.getElementById("loader").style.display = "flex"; // show loader
  setTimeout(() => {
    window.location.href = url; // redirect after delay
  }, 1500); // 1.5 sec loader
  return false;
}

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("menu-mobile");

menuBtn.addEventListener("click", () => {
  // Toggle mobile menu only
  mobileMenu.classList.toggle("hidden");
  menuBtn.classList.toggle("active");
});

// Reset menu when resizing back to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    mobileMenu.classList.add("hidden");
    menuBtn.classList.remove("active");
  }
});
