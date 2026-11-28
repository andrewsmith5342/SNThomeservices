const SERVICE_SCOPES = {
  maintenance: {
    index: "01 · Upkeep",
    title: "Home maintenance",
    summary: "Repairs and general home upkeep, handled with as little disruption as the job allows.",
    inclusions: [
      "Repairs around the house",
      "General day-to-day upkeep",
      "Small jobs grouped into one visit"
    ],
    cadence: "A single visit, or upkeep on a regular basis. The work is agreed before it starts."
  },
  cleaning: {
    index: "02 · Housekeeping",
    title: "Cleaning services",
    summary: "Deep cleaning aimed at a spotless home, not a quick once-over.",
    inclusions: [
      "A thorough clean through the home",
      "One-off deep cleans",
      "A regular cleaning visit"
    ],
    cadence: "Booked as a one-off, or kept to an agreed day."
  },
  windows: {
    index: "03 · Glass",
    title: "Window cleaning",
    summary: "Windows cleaned inside and out, so the glass is clear from both sides.",
    inclusions: [
      "Interior glass",
      "Exterior glass",
      "Frames left tidy after the clean"
    ],
    cadence: "A one-off clean, or a regular round."
  },
  outdoor: {
    index: "04 · Outside",
    title: "Gardening & outdoor care",
    summary: "Gardens and outdoor spaces kept looking cared for through the year.",
    inclusions: [
      "Garden upkeep",
      "Outdoor areas around the house",
      "Seasonal attention when the garden needs it"
    ],
    cadence: "A visit when it is due, or outdoor care on a regular rhythm."
  },
  decluttering: {
    index: "05 · Organisation",
    title: "Decluttering & organisation",
    summary: "Rooms edited and set out so they stay calm, functional and easy to use.",
    inclusions: [
      "Sorting what stays and what goes",
      "Spaces arranged so they can be used",
      "A result that is straightforward to keep"
    ],
    cadence: "A focused session, or several rooms in turn."
  },
  checks: {
    index: "06 · Peace of mind",
    title: "Property checks",
    summary: "A regular look around the property, with a clear note of anything that needs attention.",
    inclusions: [
      "A walk around the property",
      "A note of what needs attention",
      "Follow-up arranged if something should be repaired"
    ],
    cadence: "Visits on an agreed rhythm, so the property is not left unchecked."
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

function closeMenu() {
  siteMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function closeDrawer() {
  drawerBackdrop.classList.remove("is-open");
  scopeDrawer.classList.remove("is-open");
  scopeDrawer.setAttribute("aria-hidden", "true");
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

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
    closeMenu();
  }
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

  const subject = encodeURIComponent(`Consultation enquiry from ${name}`);
  const body = encodeURIComponent(lines.join("\n"));
  window.location.href = `mailto:info@snthomeservices.co.uk?subject=${subject}&body=${body}`;
});
