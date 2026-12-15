/* The Good Part: CMS test page
   Renders the adoptable dogs and success stories from data/*.json.
   Edits made in the CMS land in those JSON files on main. */

// TODO: confirm the general Shelterluv adoption form URL.
// Used when a dog has no adoption form link of its own.
const GENERAL_ADOPTION_FORM_URL = "https://www.shelterluv.com/";

const state = { dogs: [], stories: [] };

const ICONS = {
  paw: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15.2394 13.8007C13.9194 11.4008 13.5102 10.8008 11.9994 10.8008C10.4887 10.8008 9.91626 11.7068 8.59628 14.0971C7.46589 16.1407 5.18112 16.3111 4.61112 18.0463C4.49472 18.3643 4.43713 18.8587 4.43953 19.2007C4.43953 20.6119 5.38391 21.6007 6.5995 21.6007C8.11028 21.6007 10.1995 20.4007 11.9994 20.4007C13.7994 20.4007 15.8886 21.6007 17.3994 21.6007C18.615 21.6007 19.5593 20.6131 19.5593 19.2007C19.5593 18.8587 19.5005 18.3643 19.3841 18.0463C18.8142 16.3051 16.3698 15.8443 15.2394 13.8007Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M21.8249 7.29957C21.6707 7.23441 21.5051 7.20094 21.3377 7.20117H21.3197C20.4377 7.21557 19.4477 8.10116 18.9281 9.44035C18.3053 11.0423 18.5921 12.6803 19.5737 13.1027C19.7285 13.1687 19.8941 13.2011 20.0609 13.2011C20.9477 13.2011 21.9509 12.3107 22.4741 10.9619C23.0933 9.35995 22.8005 7.72197 21.8249 7.29957Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M8.96949 8.40032C9.03549 8.40032 9.10029 8.40032 9.16509 8.38712C10.2979 8.23352 11.0047 6.77194 10.7491 5.12076C10.5055 3.56438 9.49269 2.40039 8.4307 2.40039C8.3647 2.40039 8.2999 2.40039 8.2351 2.41359C7.10232 2.56719 6.39552 4.02877 6.65112 5.67995C6.89592 7.23153 7.90871 8.40032 8.97069 8.40032H8.96949Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M17.3462 5.67995C17.603 4.02877 16.8962 2.56719 15.7623 2.41359C15.6978 2.40467 15.6329 2.40026 15.5679 2.40039C14.5059 2.40039 13.4943 3.56438 13.2519 5.12076C12.9951 6.77194 13.7019 8.23352 14.8359 8.38712C14.9007 8.39552 14.9655 8.40032 15.0303 8.40032C16.0923 8.40032 17.1062 7.23154 17.3462 5.67995Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M4.42795 13.1027C5.40713 12.6803 5.69273 11.0399 5.07114 9.44035C4.54794 8.09156 3.54596 7.20117 2.66037 7.20117C2.49237 7.20117 2.32797 7.23357 2.17197 7.29957C1.19278 7.72197 0.907187 9.36235 1.52878 10.9619C2.05197 12.3107 3.05396 13.2011 3.93955 13.2011C4.10755 13.2011 4.27195 13.1687 4.42795 13.1027Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  sex: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.17773 10.2935C6.17773 11.4995 6.65683 12.6562 7.50964 13.509C8.36244 14.3618 9.51909 14.8409 10.7251 14.8409C11.9312 14.8409 13.0878 14.3618 13.9406 13.509C14.7935 12.6562 15.2726 11.4995 15.2726 10.2935C15.2726 9.08745 14.7935 7.9308 13.9406 7.078C13.0878 6.22519 11.9312 5.74609 10.7251 5.74609C9.51909 5.74609 8.36244 6.22519 7.50964 7.078C6.65683 7.9308 6.17773 9.08745 6.17773 10.2935Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M19.8217 1.19922L14.1375 6.88348" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M15.2739 1.19922H19.8213V5.74663" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M10.7266 15.9785V22.7996" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M7.31543 19.3887H14.1365" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  scale: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.73394 4.59918L12.0006 10.2658M12.0006 10.2658H15.4005C16.0017 10.2658 16.5782 10.027 17.0033 9.60189C17.4284 9.17681 17.6672 8.60029 17.6672 7.99914V3.46586C17.6672 2.86471 17.4284 2.28818 17.0033 1.8631C16.5782 1.43802 16.0017 1.19922 15.4005 1.19922H8.60062C7.99947 1.19922 7.42294 1.43802 6.99787 1.8631C6.57279 2.28818 6.33398 2.86471 6.33398 3.46586V7.99914C6.33398 8.60029 6.57279 9.17681 6.99787 9.60189C7.42294 10.027 7.99947 10.2658 8.60062 10.2658H12.0006Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M17.6665 3.4668H19.9332C20.5343 3.4668 21.1108 3.7056 21.5359 4.13068C21.961 4.55576 22.1998 5.13229 22.1998 5.73344V19.3333C22.1998 19.9344 21.961 20.5109 21.5359 20.936C21.1108 21.3611 20.5343 21.5999 19.9332 21.5999H4.06669C3.46554 21.5999 2.88901 21.3611 2.46393 20.936C2.03885 20.5109 1.80005 19.9344 1.80005 19.3333V5.73344C1.80005 5.13229 2.03885 4.55576 2.46393 4.13068C2.88901 3.7056 3.46554 3.4668 4.06669 3.4668H6.33333M9.73328 17.0666H14.2666" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 10H3M21 11.5V8.8C21 7.11984 21 6.27976 20.673 5.63803C20.3854 5.07354 19.9265 4.6146 19.362 4.32698C18.7202 4 17.8802 4 16.2 4H7.8C6.11984 4 5.27976 4 4.63803 4.32698C4.07354 4.6146 3.6146 5.07354 3.32698 5.63803C3 6.27976 3 7.11984 3 8.8V17.2C3 18.8802 3 19.7202 3.32698 20.362C3.6146 20.9265 4.07354 21.3854 4.63803 21.673C5.27976 22 6.11984 22 7.8 22H12.5M16 2V6M8 2V6M17.4976 15.7119C16.7978 14.9328 15.6309 14.7232 14.7541 15.4367C13.8774 16.1501 13.7539 17.343 14.4425 18.1868C15.131 19.0306 17.4976 21 17.4976 21C17.4976 21 19.8642 19.0306 20.5527 18.1868C21.2413 17.343 21.1329 16.1426 20.2411 15.4367C19.3492 14.7307 18.1974 14.9328 17.4976 15.7119Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  dog: '<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false"><path d="M12.8333 5.83398H15.1666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M22.1666 14C21.3884 20.2218 19.4448 23.3333 16.3333 23.3333H11.6666C8.55509 23.3333 6.61142 20.2218 5.83325 14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M12.8333 18.666C12.8333 19.4442 13.2218 19.8327 13.9999 19.8327C14.7781 19.8327 15.1666 19.4442 15.1666 18.666H12.8333Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M14 21V23.3333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M11.6667 12.834V12.8457" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M16.3333 12.834V12.8457" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M5.83326 4.66602L12.8333 5.79768L5.5556 13.6003C5.35116 13.8301 5.06576 13.9719 4.75915 13.9961C4.45254 14.0202 4.14847 13.9248 3.9106 13.7298C3.74927 13.5986 3.628 13.4247 3.56056 13.2279C3.49312 13.0312 3.48222 12.8195 3.5291 12.6168L5.83326 4.66602Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/><path d="M22.1667 4.66602L15.1667 5.79768L22.4444 13.6003C22.8621 14.0763 23.5982 14.1347 24.0894 13.7298C24.2507 13.5986 24.372 13.4247 24.4395 13.2279C24.5069 13.0312 24.5178 12.8195 24.4709 12.6168L22.1667 4.66602Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  chevronRight: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 12L10 8L6 4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
  chevronLeft: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M10 12L6 8L10 4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>'
};

function fillIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((slot) => {
    slot.innerHTML = ICONS[slot.dataset.icon] || "";
  });
}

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

  const prev = el("button", { class: "gallery-nav prev", type: "button", "aria-label": "Previous photo" });
  const next = el("button", { class: "gallery-nav next", type: "button", "aria-label": "Next photo" });
  prev.innerHTML = ICONS.chevronLeft;
  next.innerHTML = ICONS.chevronRight;
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  main.append(prev, next);

  if (photos.length < 2) {
    prev.hidden = true;
    next.hidden = true;
  }

  photos.forEach((src, i) => {
    const btn = el("button", {
      class: "thumb",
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
  const crumbIcon = el("span", { class: "crumb-icon" });
  crumbIcon.innerHTML = ICONS.chevronLeft;
  const breadcrumb = el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
    crumbIcon,
    el("a", { href: "#dogs" }, "Adopt"),
    el("span", { class: "crumb-sep" }, "|"),
    el("span", {}, `Meet ${dog.name}`)
  ]);
  const card = el("div", { class: "dog-detail-inner" }, [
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
  ]);
  container.replaceChildren(breadcrumb, card);
}

function route() {
  const listing = document.getElementById("dog-listing");
  const detail = document.getElementById("dog-detail");
  const match = location.hash.match(/^#dog\/(.+)$/);
  const dog = match
    ? state.dogs.find((d) => slugify(d.name) === decodeURIComponent(match[1]))
    : null;

  // The header and "Follow along" link belong to the listing only.
  const listingOnly = [document.getElementById("dogs-head"), document.getElementById("dogs-follow")];

  if (dog) {
    renderDetail(dog);
    listing.hidden = true;
    detail.hidden = false;
    listingOnly.forEach((node) => { node.hidden = true; });
    window.scrollTo(0, 0);
  } else {
    listing.hidden = false;
    detail.hidden = true;
    listingOnly.forEach((node) => { node.hidden = false; });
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

fillIcons();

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
