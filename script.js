// SweetAlert CDN required in HTML <head>
// <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

const authBtn = document.getElementById("authBtn");
const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");
const toggleAuth = document.getElementById("toggleAuth");
const authTitle = document.getElementById("authTitle");
const nameField = document.getElementById("name");
const authForm = document.getElementById("authForm");
const postBtn = document.getElementById("postBtn");
const navRight = document.querySelector(".nav-right");

let isSignup = false;
let loggedIn = false;
let currentUser = null;

// Open Auth Modal
authBtn.addEventListener("click", () => {
  if (!loggedIn) {
    authModal.classList.remove("hidden");
    resetForm();
  }
});

// Close Modal
closeAuth.addEventListener("click", () => {
  authModal.classList.add("hidden");
});

// Toggle between SignIn and SignUp
toggleAuth.addEventListener("click", () => {
  isSignup = !isSignup;
  if (isSignup) {
    authTitle.textContent = "Sign Up";
    nameField.classList.remove("hidden");
    toggleAuth.innerHTML =
      `Already have an account? <span class="link">Sign In</span>`;
  } else {
    authTitle.textContent = "Sign In";
    nameField.classList.add("hidden");
    toggleAuth.innerHTML =
      `Don't have an account? <span class="link">Sign Up</span>`;
  }
});

// Form Submit
authForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const fullName = document.getElementById("name").value;

  if (isSignup) {
    currentUser = { name: fullName, email };
    Swal.fire("Success!", "Signup Successful 🎉", "success");
  } else {
    currentUser = { name: "User", email };
    Swal.fire("Welcome!", "Login Successful 🚀", "success");
  }

  loggedIn = true;
  authModal.classList.add("hidden");
  postBtn.disabled = false;
  showProfile();
});

// Show Profile in Navbar
function showProfile() {
  navRight.innerHTML = `
    <div id="profile">
      <span><strong>${currentUser.name}</strong></span>
      <span>(${currentUser.email})</span>
      <button id="logoutBtn">Logout</button>
      <button id="postBtn">+ Sell</button>
    </div>
  `;

  // Re-bind buttons
  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    Swal.fire({
      icon: "question",
      title: "Logout?",
      text: "Do you really want to logout?",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout"
    }).then((result) => {
      if (result.isConfirmed) {
        loggedIn = false;
        currentUser = null;
        postBtn.disabled = true;
        navRight.innerHTML = `
          <button id="authBtn">Login / Signup</button>
          <button id="postBtn" disabled>+ Sell</button>
        `;
        Swal.fire("Logged out!", "You have successfully logged out.", "success");

        // Re-bind authBtn
        document.getElementById("authBtn").addEventListener("click", () => {
          if (!loggedIn) {
            authModal.classList.remove("hidden");
            resetForm();
          }
        });
      }
    });
  });

  // Re-bind postBtn
  const newPostBtn = document.getElementById("postBtn");
  newPostBtn.addEventListener("click", () => {
    if (loggedIn) {
      document.getElementById("adFormSection").classList.remove("hidden");
    } else {
      Swal.fire("Login Required!", "Please login first to post an ad.", "warning");
    }
  });
}

// Ads Section
const adFormSection = document.getElementById("adFormSection");
const adForm = document.getElementById("adForm");
const cancelForm = document.getElementById("cancelForm");
const adsContainer = document.getElementById("ads-container");

// Cancel Post
cancelForm.addEventListener("click", () => {
  adFormSection.classList.add("hidden");
});

// Submit Ad
adForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;
  const image = document.getElementById("image").value;
  const locationInput = document.getElementById("locationInput").value;
  const description = document.getElementById("description").value;

  const adCard = document.createElement("div");
  adCard.classList.add("ad-card");

  adCard.innerHTML = `
    <img src="${image}" alt="${title}">
    <div class="ad-info">
      <h3>${title}</h3>
      <p><strong>Rs ${price}</strong></p>
      <p>${locationInput}</p>
    </div>
  `;

  // On card click → show details
  adCard.addEventListener("click", () => {
    Swal.fire({
      title: title,
      html: `
        <img src="${image}" alt="${title}" style="width:100%; border-radius:10px; margin-bottom:15px;">
        <p><strong>Price:</strong> Rs ${price}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Location:</strong> ${locationInput}</p>
        <p><strong>Description:</strong> ${description}</p>
      `,
      width: "500px"
    });
  });

  adsContainer.appendChild(adCard);
  adForm.reset();
  adFormSection.classList.add("hidden");

  Swal.fire("Ad Posted!", "Your ad has been posted successfully 🎉", "success");
});

// Reset Form
function resetForm() {
  authForm.reset();
  isSignup = false;
  nameField.classList.add("hidden");
  authTitle.textContent = "Sign In";
  toggleAuth.innerHTML = `Don't have an account? <span class="link">Sign Up</span>`;
}



