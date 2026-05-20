// Car data - using stable Unsplash image URLs
const cars = [
  {
    name: "Ford Mustang",
    category: "sports",
    year: 2022,
    image: "https://images.unsplash.com/photo-1547245324-d777c6f05e80?w=800&q=80",
  },
  {
    name: "Lamborghini Huracan",
    category: "sports",
    year: 2021,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
  },
  {
    name: "Porsche 911",
    category: "sports",
    year: 2023,
    image: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800&q=80",
  },
  {
    name: "Tesla Model S",
    category: "ev",
    year: 2023,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
  },
  {
    name: "Tesla Model 3",
    category: "ev",
    year: 2022,
    image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&q=80",
  },
  {
    name: "Range Rover Sport",
    category: "suv",
    year: 2023,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    name: "Jeep Wrangler",
    category: "suv",
    year: 2022,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
  },
  {
    name: "Ford Bronco",
    category: "suv",
    year: 2023,
    image: "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=800&q=80",
  },
  {
    name: "Chevrolet Camaro",
    category: "classic",
    year: 1969,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
  },
  {
    name: "Volkswagen Beetle",
    category: "classic",
    year: 1967,
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
  },
  {
    name: "BMW M4",
    category: "sports",
    year: 2023,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
  },
  {
    name: "Audi e-tron GT",
    category: "ev",
    year: 2023,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
];

const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const emptyState = document.getElementById("empty-state");

let activeFilter = "all";
let searchTerm = "";

function render() {
  const term = searchTerm.trim().toLowerCase();
  const filtered = cars.filter((c) => {
    const matchesFilter = activeFilter === "all" || c.category === activeFilter;
    const matchesSearch = !term || c.name.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  gallery.innerHTML = filtered
    .map(
      (c) => `
      <article class="card" data-name="${c.name}" data-image="${c.image}">
        <div class="img-wrap">
          <img src="${c.image}" alt="${c.name}" loading="lazy" />
        </div>
        <div class="info">
          <h3>${c.name}</h3>
          <div class="meta">
            <span>${c.year}</span>
            <span class="tag">${c.category}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  emptyState.hidden = filtered.length > 0;

  // Re-attach card click handlers
  gallery.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(card.dataset.image, card.dataset.name);
    });
  });
}

// Filter buttons
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  render();
});

// Search
search.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  render();
});

// Lightbox
function openLightbox(src, alt) {
  let lb = document.querySelector(".lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="Close">&times;</button>
      <img src="" alt="" />
    `;
    document.body.appendChild(lb);

    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox-close")) {
        lb.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("open");
    });
  }
  lb.querySelector("img").src = src;
  lb.querySelector("img").alt = alt;
  lb.classList.add("open");
}

// Initial render
render();
