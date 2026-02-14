/* ======================
   SIGNUP
====================== */
function signup() {
  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "login.html";
}


/* ======================
   LOGIN
  
====================== */
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("auth", "true");
    window.location.href = "home-page-1.html"; // home page
  } else {
    alert("Invalid credentials");
  }
}


/* ======================
   LOGOUT
====================== */
function logout() {
  localStorage.removeItem("auth");
  window.location.href = "home-page-1.html";
}


/* ======================
   PROTECTED PAGE GUARD
====================== */
function checkAuth() {
  const isAuth = localStorage.getItem("auth") === "true";
  if (!isAuth) {
    window.location.href = "login.html";
  }
}


/* ======================
   NAVBAR LOGIN / LOGOUT TOGGLE
====================== */
function updateNavbarAuth() {
  const isAuth = localStorage.getItem("auth");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!logoutBtn) return;

  if (isAuth) {
    logoutBtn.style.display = "inline-flex";
  } else {
    logoutBtn.style.display = "none";
  }
}

