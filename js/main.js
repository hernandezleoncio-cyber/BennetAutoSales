const inventory = [
  {
    year: 2019,
    make: "Ford",
    model: "F-150 XLT",
    trim: "Crew Cab · 4×4",
    miles: "74,200 mi",
    price: "$32,900",
    tag: "Featured",
    image:
      "https://images.pexels.com/photos/33336584/pexels-photo-33336584.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    year: 2021,
    make: "Ram",
    model: "1500 TRX",
    trim: "Crew Cab · Supercharged",
    miles: "28,600 mi",
    price: "$68,500",
    tag: "Standout",
    image:
      "https://images.pexels.com/photos/12523016/pexels-photo-12523016.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    year: 2020,
    make: "Toyota",
    model: "Tacoma",
    trim: "TRD Off-Road · 4×4",
    miles: "41,800 mi",
    price: "$36,750",
    tag: "Pickup",
    image:
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    year: 2018,
    make: "Ford",
    model: "Expedition",
    trim: "XLT · 4×4",
    miles: "89,400 mi",
    price: "$29,900",
    tag: "SUV",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    year: 2019,
    make: "Land Rover",
    model: "Range Rover Evoque",
    trim: "SE · AWD",
    miles: "52,100 mi",
    price: "$27,400",
    tag: "SUV",
    image:
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    year: 2021,
    make: "Mercedes-Benz",
    model: "G-Class",
    trim: "G 63 · AMG",
    miles: "24,800 mi",
    price: "$139,900",
    tag: "Premium",
    image:
      "https://images.pexels.com/photos/1429775/pexels-photo-1429775.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

function renderInventory() {
  const root = document.querySelector("[data-inventory]");
  if (!root) return;

  root.innerHTML = inventory
    .map(
      (vehicle) => `
      <article class="vehicle reveal">
        <div class="vehicle-media">
          <img src="${vehicle.image}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" loading="lazy" width="1200" height="750" />
          <span class="vehicle-badge">${vehicle.tag}</span>
        </div>
        <div class="vehicle-body">
          <h3>${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
          <div class="vehicle-meta">
            <span>${vehicle.trim}</span>
            <span>${vehicle.miles}</span>
          </div>
          <p class="vehicle-price">${vehicle.price}</p>
          <a class="vehicle-cta" href="tel:+14794881015">Call about this unit</a>
        </div>
      </article>
    `
    )
    .join("");
}

function setupHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }
}

function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((node, index) => {
    node.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`;
    observer.observe(node);
  });
}

function setupForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    status.textContent = `Thanks${name ? `, ${name.split(" ")[0]}` : ""}. On the live site this reaches the lot — for now, call (479) 488-1015.`;
    form.reset();
  });
}

function setupYear() {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

renderInventory();
setupHeader();
setupForm();
setupYear();
setupReveal();
