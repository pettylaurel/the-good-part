/* The Good Part: CMS test page
   Renders the adoptable dogs and success stories from data/*.json.
   Edits made in the CMS land in those JSON files on main. */

// TODO: confirm the general Shelterluv adoption form URL.
// Used when a dog has no adoption form link of its own.
const GENERAL_ADOPTION_FORM_URL = "https://www.shelterluv.com/";

const state = { dogs: [], stories: [] };

const ICONS = {
  paw: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="10" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="14" cy="5.5" r="2"/><circle cx="18" cy="10" r="2"/><path d="M8 16.5c0-2.6 1.8-4.5 4-4.5s4 1.9 4 4.5c0 1.6-1.2 2.5-4 2.5s-4-.9-4-2.5z"/></svg>',
  sex: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M15 4h5v5"/></svg>',
  scale: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M12 9.5V8"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
};

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of [].concat(children)) {
    if (child === undefined || child === null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function slugify(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatDate(iso) {
  if (!iso) return "";
  // Parse as UTC so the date does not shift a day in other time zones.
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

function photoWrap(src, alt) {
  const img = el("img", { src: src || "", alt: alt || "", loading: "lazy" });
  if (!src) img.classList.add("is-missing");
  img.addEventListener("error", () => img.classList.add("is-missing"));
  return el("div", { class: "photo-wrap" }, img);
}

// Breed, weight, sex and age, in the order the Figma frames use.
function buildStats(dog) {
  const items = [
    { label: "Breed:", value: dog.breed, icon: "paw" },
    { label: "Weight:", value: dog.weight, icon: "scale" },
    { label: "Sex:", value: dog.sex, icon: "sex" },
    { label: "Age:", value: dog.age, icon: "calendar" }
  ];
  const wrap = el("div", { class: "dog-stats" });
  for (const item of items) {
    const icon = el("span", { class: "stat-icon" });
    icon.innerHTML = ICONS[item.icon];
    wrap.append(el("div", { class: "stat" }, [
      icon,
      el("div", { class: "stat-text" }, [
        el("span", { class: "stat-label" }, item.label),
        el("span", { class: "stat-value" }, item.value || "")
      ])
    ]));
  }
  return wrap;
}

function adoptUrl(dog) {
  return dog.adoptionFormUrl || GENERAL_ADOPTION_FORM_URL;
}

function dogCard(dog) {
  const slug = slugify(dog.name);
  return el("article", { class: "dog-card" }, [
    el("h2", {}, `Meet ${dog.name}`),
    buildStats(dog),
    photoWrap((dog.photos || [])[0], dog.name),
    el("p", { class: "dog-bio" }, dog.bio || ""),
    el("div", { class: "dog-actions" }, [
      el("a", { class: "btn btn-primary", href: `#dog/${slug}` }, "Learn more"),
      el("a", {
        class: "btn btn-outline",
        href: adoptUrl(dog),
        target: "_blank",
        rel: "noopener"
      }, "Apply to adopt")
    ])
  ]);
}

function renderListing() {
  const list = document.getElementById("dog-listing");
  if (state.dogs.length === 0) {
    list.replaceChildren(el("p", {}, "No dogs are available for adoption right now."));
    return;
  }
  list.replaceChildren(...state.dogs.map(dogCard));
}

function galleryFor(dog) {
  const photos = dog.photos || [];
  const main = el("div", { class: "gallery-main" });
  const mainImg = el("img", { src: photos[0] || "", alt: dog.name, loading: "lazy" });
  if (!photos[0]) mainImg.classList.add("is-missing");
  mainImg.addEventListener("error", () => mainImg.classList.add("is-missing"));
  main.append(mainImg);

  const thumbs = el("ul", { class: "thumbs" });
  let index = 0;

  function show(next) {
    index = (next + photos.length) % photos.length;
    mainImg.classList.remove("is-missing");
    mainImg.src = photos[index];
    thumbs.querySelectorAll("button").forEach((btn, i) => {
      btn.setAttribute("aria-current", i === index ? "true" : "false");
    });
  }

  const prev = el("button", { class: "gallery-nav prev", type: "button", "aria-label": "Previous photo" }, "‹");
  const next = el("button", { class: "gallery-nav next", type: "button", "aria-label": "Next photo" }, "›");
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  main.append(prev, next);

  if (photos.length < 2) {
    prev.hidden = true;
    next.hidden = true;
  }

  photos.forEach((src, i) => {
    const btn = el("button", {
      type: "button",
      "aria-label": `Show photo ${i + 1} of ${photos.length}`,
      "aria-current": i === 0 ? "true" : "false"
    }, [photoWrap(src, `${dog.name}, photo ${i + 1}`)]);
    btn.addEventListener("click", () => show(i));
    thumbs.append(el("li", { class: "thumb-item" }, btn));
  });

  return el("div", { class: "gallery" }, [main, thumbs]);
}

function renderDetail(dog) {
  const container = document.getElementById("dog-detail");
  const paragraphs = (dog.bio || "").split(/\n\s*\n/).filter((p) => p.trim());
  container.replaceChildren(el("div", { class: "dog-detail-inner" }, [
    el("a", { class: "back-link", href: "#dogs" }, "← All dogs"),
    el("h2", {}, `Meet ${dog.name}`),
    buildStats(dog),
    galleryFor(dog),
    el("div", { class: "dog-detail-bio" }, paragraphs.map((p) => el("p", {}, p.trim()))),
    el("a", {
      class: "btn btn-primary dog-detail-apply",
      href: adoptUrl(dog),
      target: "_blank",
      rel: "noopener"
    }, "Apply to adopt")
  ]));
}

function route() {
  const listing = document.getElementById("dog-listing");
  const detail = document.getElementById("dog-detail");
  const match = location.hash.match(/^#dog\/(.+)$/);
  const dog = match
    ? state.dogs.find((d) => slugify(d.name) === decodeURIComponent(match[1]))
    : null;

  if (dog) {
    renderDetail(dog);
    listing.hidden = true;
    detail.hidden = false;
    window.scrollTo(0, 0);
  } else {
    listing.hidden = false;
    detail.hidden = true;
  }
}

function storyCard(story) {
  return el("article", { class: "story-card" }, [
    photoWrap(story.photo, story.name),
    el("h3", { class: "story-name" }, [
      story.name,
      story.fosteredByUs ? el("span", { class: "star" }, "*") : null
    ]),
    el("p", { class: "story-intro" }, story.intro || ""),
    el("p", { class: "story-date" }, formatDate(story.adoptionDate)),
    el("dl", { class: "story-details" }, (story.details || []).map((d) =>
      el("div", {}, [
        el("dt", { class: "story-detail-label" }, d.label || ""),
        el("dd", { class: "story-detail-answer" }, d.answer || "")
      ])
    ))
  ]);
}

function renderStories() {
  document.getElementById("story-list").replaceChildren(...state.stories.map(storyCard));
  document.getElementById("story-footnote").hidden = !state.stories.some((s) => s.fosteredByUs);
}

async function loadData() {
  const [dogsRes, storiesRes] = await Promise.all([
    fetch("data/dogs.json", { cache: "no-store" }),
    fetch("data/stories.json", { cache: "no-store" })
  ]);
  if (!dogsRes.ok || !storiesRes.ok) throw new Error("Could not load page content.");
  const dogs = await dogsRes.json();
  const stories = await storiesRes.json();
  state.dogs = (dogs.dogs || []).filter((d) => d.available !== false);
  state.stories = stories.stories || [];
}

loadData()
  .then(() => {
    renderListing();
    renderStories();
    route();
  })
  .catch((err) => {
    console.error(err);
    document.getElementById("dog-listing").replaceChildren(
      el("p", {}, "Sorry, the dog listings could not be loaded.")
    );
  });

window.addEventListener("hashchange", route);
