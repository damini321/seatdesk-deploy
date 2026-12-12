// home.js: show "My dashboard" instead of Sign in and Register when a token is stored.
const TOKEN_KEY = "seatdesk_token";

if (localStorage.getItem(TOKEN_KEY)) {
  document.getElementById("nav-signin").classList.add("hidden");
  document.getElementById("nav-register").classList.add("hidden");
  document.getElementById("nav-dashboard").classList.remove("hidden");
}