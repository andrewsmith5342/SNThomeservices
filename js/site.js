const SERVICE_SCOPES = {
  improvements: {
    index: "01 · Improvements",
    title: "Home Improvements",
    summary: "Bathroom upgrades, decorating, painting, tiling and general home improvement.",
    inclusions: [
      "Bathroom upgrades",
      "Decorating, painting and tiling",
      "General home improvement"
    ],
    cadence: "From a single room to a larger home improvement project. Get in touch to discuss your requirements and arrange a quotation."
  },
  maintenance: {
    index: "02 · Upkeep",
    title: "Property Maintenance",
    summary: "General repairs, installations, household maintenance and practical solutions.",
    inclusions: [
      "General repairs",
      "Installations",
      "Household maintenance and practical solutions"
    ],
    cadence: "Small repairs through to ongoing property maintenance. The work is discussed and quoted before it starts."
  },
  decluttering: {
    index: "03 · Organisation",
    title: "Decluttering & Organisation",
    summary: "Helping you organise, simplify and make the most of your living space.",
    inclusions: [
      "Organise your living space",
      "Simplify what you keep",
      "Make the most of each room"
    ],
    cadence: "A focused session, or several rooms in turn, shaped around how you use the space."
  },
  cleaning: {
    index: "04 · Housekeeping",
    title: "Cleaning Services",
    summary: "Deep cleaning, regular cleaning and property preparation.",
    inclusions: [
      "Deep cleaning",
      "Regular cleaning",
      "Property preparation"
    ],
    cadence: "Booked as a one-off, a regular visit, or to prepare a property."
  },
  care: {
    index: "05 · Support",
    title: "Property Care",
    summary: "Practical support to keep your property clean, comfortable and well maintained.",
    inclusions: [
      "Keep the property clean",
      "Keep it comfortable",
      "Keep it well maintained"
    ],
    cadence: "Practical support for homeowners and property owners, arranged around what the property needs."
  }
};

const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const scopeDrawer = document.getElementById("scopeDrawer");
const scopeBody = document.getElementById("scopeDrawerBody");
const scopeTitle = document.getElementById("scopeDrawerTitle");
const scopeEyebrow = document.getElementById("scopeDrawerEyebrow");
const consultationForm = document.getElementById("consultationForm");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const galleryItems = [...document.querySelectorAll("[data-gallery-index]")];

const GALLERY = galleryItems.map((item) => {
  const image = item.querySelector("img");
  return {
    src: image.getAttribute("src"),
    alt: image.getAttribute("alt"),
    caption: item.querySelector(".gallery-item__caption").textContent
  };
});

let galleryIndex = 0;

function closeMenu() {
  siteMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function closeDrawer() {
  drawerBackdrop.classList.remove("is-open");
  scopeDrawer.classList.remove("is-open");
  scopeDrawer.setAttribute("aria-hidden", "true");
}

function showGalleryImage(index) {
  galleryIndex = (index + GALLERY.length) % GALLERY.length;
  const photo = GALLERY[galleryIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
}

function openLightbox(index) {
  showGalleryImage(index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function openScope(serviceKey) {
  const data = SERVICE_SCOPES[serviceKey];
  if (!data) return;

  scopeEyebrow.textContent = data.index;
  scopeTitle.textContent = data.title;
  scopeBody.innerHTML = `
    <p class="lead">${data.summary}</p>
    <div>
      <ul class="service-card__list">
        ${data.inclusions.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <p class="service-card__desc">${data.cadence}</p>
    <a class="btn btn--lg" href="#contact">Enquire about ${data.title}</a>
  `;

  scopeBody.querySelector("a").addEventListener("click", () => {
    closeDrawer();
    const checkbox = consultationForm.querySelector(`input[value="${data.title}"]`);
    if (checkbox) checkbox.checked = true;
  });

  drawerBackdrop.classList.add("is-open");
  scopeDrawer.classList.add("is-open");
  scopeDrawer.setAttribute("aria-hidden", "false");
}

menuToggle.addEventListener("click", () => {
  const open = siteMenu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

siteMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

drawerBackdrop.addEventListener("click", closeDrawer);

document.querySelectorAll("[data-close-drawer]").forEach((button) => {
  button.addEventListener("click", closeDrawer);
});

document.querySelectorAll("[data-open-scope]").forEach((button) => {
  button.addEventListener("click", () => openScope(button.dataset.openScope));
});

galleryItems.forEach((item) => {
  item.addEventListener("click", () => openLightbox(Number(item.dataset.galleryIndex)));
});

document.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
document.querySelector("[data-lightbox-prev]").addEventListener("click", () => showGalleryImage(galleryIndex - 1));
document.querySelector("[data-lightbox-next]").addEventListener("click", () => showGalleryImage(galleryIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeDrawer();
    closeMenu();
  }

  if (lightbox.hidden) return;
  if (event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
});

consultationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(consultationForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const area = String(formData.get("area") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const services = formData.getAll("services");

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Telephone: ${phone}` : "",
    area ? `Area: ${area}` : "",
    `Services: ${services.length ? services.join(", ") : "Not specified"}`,
    "",
    notes
  ].filter((line, index, all) => line !== "" || all[index - 1] !== "");

  const subject = encodeURIComponent(`Enquiry from ${name}`);
  const body = encodeURIComponent(lines.join("\n"));
  window.location.href = `mailto:info@snthomeservices.co.uk?subject=${subject}&body=${body}`;
});
