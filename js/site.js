const SERVICE_SCOPES = {
  improvements: {
    index: "01 · Interiors & fabric",
    title: "Home Improvements",
    summary:
      "Interior upgrades delivered with care for the rest of the house, and with the least disruption we can manage.",
    inclusions: [
      "Interior painting, specialist finishes and wallpapering",
      "Cabinetry, shelving and carpentry adjustments",
      "Kitchen and bathroom cosmetic refreshes, hardware and tiling",
      "Lighting, flooring and finishing trim"
    ],
    cadence: "Project-based, with the scope and price agreed before work starts."
  },
  maintenance: {
    index: "02 · Preventative care",
    title: "Ongoing Maintenance",
    summary:
      "Regular upkeep that catches small faults before they become larger repairs.",
    inclusions: [
      "Seasonal interior and exterior checks",
      "Doors, hinges, ironmongery, seals and minor joinery",
      "Picture hanging, fixture fitting and snagging lists",
      "Coordination of a specialist trade when the job needs one"
    ],
    cadence: "A quarterly retainer, or a one-off visit when something needs attention."
  },
  cleaning: {
    index: "03 · Housekeeping",
    title: "White-Glove Cleaning",
    summary:
      "Residential cleaning matched to the surfaces in the house, including stone, timber, brass and textiles.",
    inclusions: [
      "Weekly or fortnightly housekeeping",
      "Seasonal deep cleans and interior glass and woodwork",
      "Post-renovation and move-in or move-out cleans",
      "Products chosen for stone, wood and lacquer"
    ],
    cadence: "The same team, on an agreed day and time."
  },
  decluttering: {
    index: "04 · Organisation",
    title: "Curated Decluttering",
    summary:
      "A calm edit of what stays, and storage that is straightforward to keep using.",
    inclusions: [
      "Room-by-room sorting and a plan for how the space is used",
      "Wardrobe, dressing room and pantry organisation",
      "Editing before a move, and unpacking after one",
      "Donation or removal arranged discreetly"
    ],
    cadence: "A half day, a full day, or a series of rooms."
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
