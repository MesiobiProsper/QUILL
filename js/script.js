// ========================================
// QUILL — Main JavaScript
// ========================================

// ========================================
// Provider Data
// ========================================

const providers = [
  {
    id: "alex-okafor",
    name: "Alex Okafor",
    service: "Professional Plumber",
    location: "Lagos, Nigeria",
    rating: "4.9",
    jobs: "120+",
    price: "₦10,000",
    initials: "AO",

    aboutTitle: "Professional plumbing services",

    about:
      "I provide reliable plumbing services for homes and small businesses. From repairs and installations to routine maintenance, I focus on delivering quality work and dependable service.",

    services: [
      "Pipe Repairs",
      "Leak Repairs",
      "Bathroom Installation",
      "Water System Maintenance",
    ],

    reviews: [
      {
        name: "Emeka N.",
        rating: "5.0",
        text: "Great service and very professional. The work was completed quickly.",
      },
      {
        name: "Sarah O.",
        rating: "4.8",
        text: "Very responsive and easy to work with. I would definitely recommend him.",
      },
    ],
  },

  {
    id: "chidinma-musa",
    name: "Chidinma Musa",
    service: "Professional Home Cleaner",
    location: "Abuja, Nigeria",
    rating: "4.8",
    jobs: "95+",
    price: "₦8,000",
    initials: "CM",

    aboutTitle: "Reliable home cleaning services",

    about:
      "I provide detailed and dependable cleaning services for homes, apartments and small offices. My goal is to leave every space clean, fresh and comfortable.",

    services: [
      "Home Cleaning",
      "Deep Cleaning",
      "Office Cleaning",
      "Move-In Cleaning",
    ],

    reviews: [
      {
        name: "Grace U.",
        rating: "4.9",
        text: "Very clean and professional. She did an excellent job.",
      },
      {
        name: "David K.",
        rating: "4.7",
        text: "Arrived on time and cleaned everything perfectly.",
      },
    ],
  },

  {
    id: "daniel-bello",
    name: "Daniel Bello",
    service: "Professional Electrician",
    location: "Port Harcourt, Nigeria",
    rating: "4.7",
    jobs: "80+",
    price: "₦12,000",
    initials: "DB",

    aboutTitle: "Electrical installation and repairs",

    about:
      "I help homes and businesses with electrical installations, repairs and maintenance. I focus on safe, reliable and affordable electrical work.",

    services: [
      "Electrical Repairs",
      "Wiring",
      "Light Installation",
      "Electrical Maintenance",
    ],

    reviews: [
      {
        name: "Michael A.",
        rating: "4.8",
        text: "Very knowledgeable and solved the problem quickly.",
      },
      {
        name: "Chuka E.",
        rating: "4.6",
        text: "Good service and fair pricing.",
      },
    ],
  },

  {
    id: "faith-nwosu",
    name: "Faith Nwosu",
    service: "Professional Barber",
    location: "Enugu, Nigeria",
    rating: "4.9",
    jobs: "70+",
    price: "₦5,000",
    initials: "FN",

    aboutTitle: "Modern grooming and barber services",

    about:
      "I provide professional barbering and grooming services for men and children. I focus on clean cuts, attention to detail and a comfortable experience.",

    services: [
      "Haircuts",
      "Beard Grooming",
      "Hair Styling",
      "Home Barber Services",
    ],

    reviews: [
      {
        name: "Tony C.",
        rating: "5.0",
        text: "One of the best barbers I have used. Very neat work.",
      },
      {
        name: "Ikenna O.",
        rating: "4.8",
        text: "Great haircut and excellent customer service.",
      },
    ],
  },

  {
    id: "emeka-kalu",
    name: "Emeka Kalu",
    service: "Professional Auto Mechanic",
    location: "Enugu, Nigeria",
    rating: "4.8",
    jobs: "110+",
    price: "₦15,000",
    initials: "EK",

    aboutTitle: "Reliable vehicle repair services",

    about:
      "I provide vehicle diagnostics, repairs and maintenance services. I help customers identify vehicle problems and get their cars back on the road.",

    services: [
      "Vehicle Diagnostics",
      "Engine Repairs",
      "Brake Repairs",
      "General Maintenance",
    ],

    reviews: [
      {
        name: "Obinna P.",
        rating: "4.9",
        text: "Very experienced mechanic. He fixed my car quickly.",
      },
      {
        name: "Frank O.",
        rating: "4.7",
        text: "Good mechanic and reasonable pricing.",
      },
    ],
  },

  {
    id: "sandra-obi",
    name: "Sandra Obi",
    service: "Professional Photographer",
    location: "Lagos, Nigeria",
    rating: "4.9",
    jobs: "60+",
    price: "₦20,000",
    initials: "SO",

    aboutTitle: "Creative photography services",

    about:
      "I provide photography services for events, portraits and special occasions. I focus on capturing natural moments and creating quality images.",

    services: [
      "Event Photography",
      "Portrait Photography",
      "Birthday Photography",
      "Wedding Photography",
    ],

    reviews: [
      {
        name: "Amaka R.",
        rating: "5.0",
        text: "Amazing photos and very professional.",
      },
      {
        name: "John T.",
        rating: "4.8",
        text: "She captured the event beautifully.",
      },
    ],
  },
];

// ========================================
// Get Provider ID From URL
// ========================================

function getProviderFromUrl() {
  const params = new URLSearchParams(window.location.search);

  return params.get("id");
}

// ========================================
// Find Provider
// ========================================

function findProvider(providerId) {
  return providers.find((provider) => provider.id === providerId);
}

// ========================================
// Display Providers
// ========================================

function displayProviders(providerList = providers) {
  const providerGrid = document.getElementById("provider-grid");

  if (!providerGrid) {
    return;
  }

  providerGrid.innerHTML = "";

  if (providerList.length === 0) {
    providerGrid.innerHTML = `
            <p class="empty-state">
                No providers found.
            </p>
        `;

    return;
  }

  providerList.forEach((provider) => {
    const card = document.createElement("article");

    card.className = "provider-card";

    card.innerHTML = `
            <div class="provider-avatar">
                ${provider.initials}
            </div>

            <div class="provider-info">

                <h3>
                    ${provider.name}
                </h3>

                <p class="provider-service">
                    ${provider.service}
                </p>

                <p class="provider-location">
                    ${provider.location}
                </p>

                <div class="provider-meta">

                    <span>
                        ★ ${provider.rating}
                    </span>

                    <span>
                        ${provider.jobs} jobs
                    </span>

                </div>

                <a
                    href="provider-profile.html?id=${provider.id}"
                    class="provider-link"
                >
                    View Profile
                </a>

            </div>
        `;

    providerGrid.appendChild(card);
  });
}

// ========================================
// Provider Search
// ========================================

function setupProviderSearch() {
  const searchInput = document.getElementById("provider-search");

  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", function () {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredProviders = providers.filter((provider) => {
      return (
        provider.name.toLowerCase().includes(searchTerm) ||
        provider.service.toLowerCase().includes(searchTerm) ||
        provider.location.toLowerCase().includes(searchTerm)
      );
    });

    displayProviders(filteredProviders);
  });
}

// ========================================
// Display Provider Profile
// ========================================

function displayProviderProfile() {
  const profileName = document.getElementById("profile-name");

  if (!profileName) {
    return;
  }

  const providerId = getProviderFromUrl();

  if (!providerId) {
    showProfileError("No provider was selected.");

    return;
  }

  const provider = findProvider(providerId);

  if (!provider) {
    showProfileError("Provider could not be found.");

    return;
  }

  document.title = `${provider.name} — QUILL`;

  const avatar = document.getElementById("profile-avatar");

  if (avatar) {
    avatar.textContent = provider.initials;
  }

  profileName.textContent = provider.name;

  const service = document.getElementById("profile-service");

  if (service) {
    service.textContent = provider.service;
  }

  const location = document.getElementById("profile-location");

  if (location) {
    location.textContent = provider.location;
  }

  const rating = document.getElementById("profile-rating");

  if (rating) {
    rating.textContent = `★ ${provider.rating}`;
  }

  const jobs = document.getElementById("profile-jobs");

  if (jobs) {
    jobs.textContent = `${provider.jobs} completed jobs`;
  }

  const aboutTitle = document.getElementById("profile-about-title");

  if (aboutTitle) {
    aboutTitle.textContent = provider.aboutTitle;
  }

  const about = document.getElementById("profile-about");

  if (about) {
    about.textContent = provider.about;
  }

  const price = document.getElementById("profile-price");

  if (price) {
    price.textContent = `From ${provider.price}`;
  }

  const servicesContainer = document.getElementById("profile-services");

  if (servicesContainer) {
    servicesContainer.innerHTML = "";

    provider.services.forEach((service) => {
      const serviceElement = document.createElement("span");

      serviceElement.textContent = service;

      servicesContainer.appendChild(serviceElement);
    });
  }

  const reviewsContainer = document.getElementById("profile-reviews");

  if (reviewsContainer) {
    reviewsContainer.innerHTML = "";

    provider.reviews.forEach((review) => {
      const reviewElement = document.createElement("div");

      reviewElement.className = "review";

      reviewElement.innerHTML = `
                <strong>
                    ${review.name}
                </strong>

                <span>
                    ★ ${review.rating}
                </span>

                <p>
                    ${review.text}
                </p>
            `;

      reviewsContainer.appendChild(reviewElement);
    });
  }
}

// ========================================
// Provider Profile Error
// ========================================

function showProfileError(message) {
  const profileName = document.getElementById("profile-name");

  if (profileName) {
    profileName.textContent = "Provider Not Found";
  }

  const profileService = document.getElementById("profile-service");

  if (profileService) {
    profileService.textContent = message;
  }

  const profileLocation = document.getElementById("profile-location");

  if (profileLocation) {
    profileLocation.textContent = "";
  }
}

// ========================================
// Services Search
// ========================================

function setupServiceSearch() {
  const searchInput = document.getElementById("service-search");

  const serviceList = document.getElementById("service-list");

  const emptyMessage = document.getElementById("service-empty");

  if (!searchInput || !serviceList) {
    return;
  }

  const serviceCards = Array.from(
    serviceList.querySelectorAll(".service-card"),
  );

  searchInput.addEventListener("input", function () {
    const searchTerm = searchInput.value.toLowerCase().trim();

    let visibleServices = 0;

    serviceCards.forEach((card) => {
      const serviceName = card.querySelector("h3").textContent.toLowerCase();

      const serviceDescription = card
        .querySelector("p")
        .textContent.toLowerCase();

      const matches =
        serviceName.includes(searchTerm) ||
        serviceDescription.includes(searchTerm);

      card.style.display = matches ? "" : "none";

      if (matches) {
        visibleServices++;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleServices !== 0;
    }
  });
}

// ========================================
// Login Form
// ========================================

function setupLoginForm() {
  const loginForm = document.getElementById("login-form");

  if (!loginForm) {
    return;
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      return;
    }

    window.location.href = "dashboard.html";
  });
}

// ========================================
// Page Initialization
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  displayProviders();

  setupProviderSearch();

  displayProviderProfile();

  setupServiceSearch();

  setupLoginForm();
});
