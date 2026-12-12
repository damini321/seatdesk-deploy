// home.js: show "My dashboard" instead of Sign in and Register when a token is stored.
const TOKEN_KEY = "seatdesk_token";

function updateNav() {
  const signedIn = Boolean(localStorage.getItem(TOKEN_KEY));
  document.getElementById("nav-signin").classList.toggle("hidden", signedIn);
  document.getElementById("nav-register").classList.toggle("hidden", signedIn);
  document.getElementById("nav-dashboard").classList.toggle("hidden", !signedIn);
}

updateNav();
// Runs again when the page is shown from the browser's back/forward cache.
window.addEventListener("pageshow", updateNav);