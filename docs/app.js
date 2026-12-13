"use strict";

const icons = {
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  shuffle: '<path d="m18 3 4 4-4 4m0 2 4 4-4 4M2 7h4c4 0 5 10 10 10h6M2 17h4c4 0 5-10 10-10h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  arrowDown: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  arrowUpRight: '<path d="M6 18 18 6M8 6h10v10"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4"/>',
  flash: '<path d="M8 4h8l-1 5-1 2v8a2 2 0 0 1-4 0v-8L9 9zM9 9h6"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3"/>',
  spark: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10z"/>',
  share: '<path d="M12 16V3m-4 4 4-4 4 4M8 11H5v10h14V11h-3"/>',
  install: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 17.5h4M12 6v7m-3-3 3 3 3-3"/>',
};

function icon(name) {
  return `<svg class="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const illustrated = [
  ["sheepdogs", "Best Company", "Wildlife", "#b7a58f", "Two sheepdogs resting against a warm studio backdrop.", "dog animal portrait pets beige cream warm soft light minimal clock"],
  ["hare", "Meadow Watch", "Wildlife", "#848a78", "A hare sits in pale grass with the sky behind it.", "hare rabbit animal portrait gray olive soft muted light clock"],
  ["cobalt-cat", "Stretch Break", "Illustration", "#2745ab", "A little black cat stretches in a field of cobalt.", "cat animal blue black funny playful bright minimal clock"],
  ["glacier-lake", "Stillwater Dawn", "Outdoors", "#83b9b6", "A glacial lake under a quiet sky.", "lake blue teal green mountains landscape soft light minimal clock"],
  ["night-car", "Green After Hours", "City", "#264439", "A sports car taillight glows in the rain.", "car automotive green night red dark cinematic clock"],
  ["chrome", "Chrome Constellation", "Abstract", "#394569", "Spaced-out chrome shapes on deep navy.", "retro geometric 1980s navy black blue dark iridescent clock"],

  ["arctic-fox", "Silver Fox", "Wildlife", "#b0afc7", "A silver fox in lavender snow.", "fox animal portrait wild soft light lavender gray snow clock"],
  ["red-panda", "Slow Afternoon", "Wildlife", "#6d7660", "A red panda resting on a branch.", "animal portrait panda orange red soft green muted bokeh clock"],
  ["snow-owl", "Snow Watch", "Wildlife", "#809db5", "An owl faces the camera under a pale blue sky.", "owl bird animal portrait soft light blue white gray clock"],
  ["kingfisher", "Waterline", "Action", "#336963", "A kingfisher breaks the surface in one clean motion.", "animal wildlife bird flight water teal green dark crisp freeze motion clock"],
  ["snow-leopard", "Midair", "Action", "#bdb09d", "A snow leopard leaps across a rocky shelf.", "animal wildlife cat beige gray soft light freeze motion clock"],
  ["egret", "Pink Takeoff", "Action", "#bd8391", "An egret lifts its wings above still water.", "animal wildlife bird flight pastel pink soft light freeze motion clock"],
  ["blue-pass", "Blue Divide", "Outdoors", "#667fa3", "A lone hiker below a misty mountain range.", "blue mountains mountain hiking soft light cinematic clock"],
  ["violet-camp", "Night at Camp", "Illustration", "#4a366a", "A warm campsite in a violet forest.", "outdoors night camping mountain purple dark cinematic campfire clock"],
  ["ginger-cat", "Orange on Mint", "Illustration", "#78bea8", "A small ginger cat rests against a mint backdrop.", "cat animal playful funny cute teal mint green pastel soft light clock"],
  ["optical-glass", "Glass Current", "Abstract", "#7374a7", "Blue glass catches a soft amber reflection.", "optical orange blue glass soft light minimal texture clock"],
  ["mantis", "Stem Study", "Wildlife", "#6f8257", "A praying mantis sharp against a soft green background.", "insect animal portrait macro sage green soft muted clock"],
  ["gannet", "Before the Splash", "Action", "#53697f", "A diving gannet just above the water.", "bird animal wildlife high shutter freeze motion blue gray soft clock"],

  ["tea-hills", "Tea Terraces", "Outdoors", "#4c6736", "Terraced tea hills inspired by Nepal in late-afternoon light.", "nepal tea mountains green fields"],
  ["pink-arches", "Rose Arcade", "City", "#bf7066", "A succession of dusty pink arches in a Marrakech-inspired passage.", "pink marrakech morocco architecture arch"],
  ["jellyfish", "Pelagic Blue", "Outdoors", "#061731", "A luminous blue jellyfish drifts through deep water.", "sea ocean jellyfish dark underwater oled"],
  ["dunes", "Ember Dunes", "Outdoors", "#4a2619", "Copper ridgelines against a deep indigo sky.", "desert sand orange"],
  ["himalaya", "Himalayan Stillness", "Outdoors", "#5c777b", "The first light on a Himalayan lake, inspired by Nepal.", "nepal mountains snow teal sunrise water"],
  ["tokyo", "Tokyo After Rain", "City", "#4b1835", "Magenta reflections spill across a narrow night-time street.", "japan neon pink urban rain"],
  ["aurora", "Polar Signal", "Space", "#123738", "A curtain of teal and violet light over a frozen horizon.", "aurora northern lights night"],
  ["cobalt", "Blue Current", "Abstract", "#10174b", "A cobalt ribbon suspended in darkness.", "blue dark black OLED ribbon"],
  ["forest", "Forest in Fog", "Outdoors", "#223621", "Mist hangs between the trees of an evergreen forest.", "green fog woods dark"],
  ["courtyard", "Terracotta Steps", "City", "#a46848", "Soft light falls across an arch and a quiet staircase.", "orange mediterranean architecture concrete"],
  ["crescent", "Blue Limb", "Space", "#080d16", "An ultramarine planet edge fades into black.", "planet crescent black OLED dark"],
  ["sage", "Still Glass", "Abstract", "#646f57", "A frosted glass sphere meets a pool of sage-green water.", "minimal glass sphere green"],
  ["freiburg", "Freiburg in the Fog", "City", "#68625c", "A cyclist under warm streetlights in an imagined Freiburg lane.", "germany old town rain dusk street"],
  ["tidal", "Under the Tide", "Outdoors", "#125866", "Sunlight filters through ripples in turquoise water.", "ocean sea teal blue sunlight"],
  ["nebula", "Stardust", "Space", "#321e23", "A scattering of stars inside a warm, smoky nebula.", "galaxy red stars dark"],
  ["beech", "Black Forest Autumn", "Outdoors", "#776756", "A lone copper-colored tree on a misty hillside.", "germany autumn fall orange tree leaves"],
  ["platform", "Last Platform", "City", "#334454", "An amber window warms a concrete station at blue hour.", "brutalism train station architecture blue"],
  ["silk", "Molten Silk", "Abstract", "#552719", "Luminous folds in burnt orange and deep red.", "orange copper fabric black OLED dark"],
].map(([id, title, category, color, note, tags]) => ({ id, title, category, color, note, tags }));

const byId = (id) => document.getElementById(id);
const storage = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* Storage can be unavailable in some browser contexts. */ }
  },
};
const savedPhotos = storage.read("fieldglass-online-photos", {});
const keptDesigns = storage.read("fieldglass-kept-designs", []);
const collections = storage.read("fieldglass-collections", []);
const featuredIds = ["pattern-paper-8", "pattern-orbs-4"];
const featured = featuredIds.map((id) => wallpaperPresets.find((item) => item.id === id));
const leadIds = ["arctic-fox", "kingfisher", "sheepdogs", "blue-pass", "ginger-cat", "optical-glass"];
const lead = leadIds.map((id) => illustrated.find((item) => item.id === id));
const items = [...lead, ...featured, ...illustrated.filter(({ id }) => !leadIds.includes(id)), ...wallpaperPresets.filter(({ id }) => !featuredIds.includes(id))];
const thumbnails = new Map();
const savedName = "favorites";
const designsName = "designs";
const limitStep = 18;
let displayLimit = limitStep;
let activeCollection = savedName;

const storedFavorites = storage.read("fieldglass-favorites", []);
const favorites = new Set(Array.isArray(storedFavorites) ? storedFavorites : []);
const gallery = byId("gallery");
const search = byId("search");
const preview = byId("preview");
const cardButtons = new Map();
let category = "All";
let savedOnly = false;
let visible = items.slice();
let current = null;
let sequence = [];
let previewTrigger;
let toastTimer;

document.querySelectorAll("[data-icon]").forEach((node) => {
  node.innerHTML = icon(node.dataset.icon);
});

function displayToast(message) {
  const toast = byId("toast");
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
}

function art(item, thumbnail = false) {
  if (item.remote) return thumbnail ? item.remote.thumbnail : item.remote.image;
  if (item.settings) {
    if (!thumbnails.has(item.id)) thumbnails.set(item.id, atlasThumbnail(item.settings));
    return thumbnails.get(item.id);
  }
  return `art/${item.id}${thumbnail ? "-thumb.webp" : ".jpg"}`;
}

function updateFavoriteButton(button, item) {
  const isSaved = favorites.has(item.id);
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute("aria-label", `${isSaved ? "Remove" : "Save"} ${item.title}`);
}

function updateSavedHeader() {
  byId("saved").setAttribute("aria-pressed", String(savedOnly));
  const badge = byId("saved-count");
  badge.textContent = favorites.size;
  badge.hidden = !favorites.size;
}

function storePhoto(item) {
  if (!item?.remote) return;
  const kept = favorites.has(item.id) || collections.some(({ ids }) => ids.includes(item.id));
  if (kept) savedPhotos[item.id] = item;
  else delete savedPhotos[item.id];
  storage.write("fieldglass-online-photos", savedPhotos);
}

function toggleFavorite(item) {
  const isSaved = !favorites.has(item.id);
  if (isSaved) favorites.add(item.id);
  else favorites.delete(item.id);
  storage.write("fieldglass-favorites", [...favorites]);
  storePhoto(item);
  updateSavedHeader();
  if (savedOnly) {
    const focusedId = document.activeElement?.closest(".card")?.dataset.id;
    const index = visible.findIndex((wall) => wall.id === focusedId);
    renderGallery();
    if (index !== -1) {
      const nextFocus = visible[Math.min(index, visible.length - 1)];
      (cardButtons.get(nextFocus?.id) ?? byId("reset")).focus();
    }
  } else if (cardButtons.has(item.id)) {
    updateFavoriteButton(cardButtons.get(item.id), item);
  }
  if (current?.id === item.id) updateFavoriteButton(byId("save-wall"), item);
  if (isSaved && !item.remote && !item.settings && navigator.serviceWorker?.controller) {
    navigator.serviceWorker.controller.postMessage({ save: new URL(art(item), location.href).href });
  }
  displayToast(isSaved ? "Saved to favorites" : "Removed from favorites");
}

const normalizeSearch = (value) => value.toLowerCase().replace(/gr[ae]ys?/g, "gray").match(/[a-z0-9]+/g) ?? [];
const ignoredWords = new Set(["a", "an", "the", "with", "for", "room", "space", "and", "wallpapers", "wallpaper"]);
const termAliases = { dogs: "dog", cats: "cat", mountains: "mountain", animals: "animal", birds: "bird", oled: "dark", "minimalist": "minimal" };
function searchable(item) {
  return normalizeSearch(`${item.title} ${item.category} ${item.note} ${item.tags}`).map((word) => termAliases[word] ?? word);
}
function renderGallery() {
  byId("browse-source").hidden = savedOnly;
  byId("online-controls").hidden = savedOnly || !online;
  byId("online-next").hidden = savedOnly || !online;
  byId("filters").hidden = !savedOnly && online;
  document.querySelector(".browse-options:not(form)").hidden = !savedOnly && online;
  byId("built-in").setAttribute("aria-pressed", String(!online));
  byId("online-photos").setAttribute("aria-pressed", String(online));
  search.placeholder = !savedOnly && online ? "Try kingfisher flight" : "Try gray material teal";
  if (online && !savedOnly) {
    byId("collection-title").textContent = "Discover";
    byId("library-tools").hidden = true;
    byId("empty").hidden = true;
    byId("more").hidden = true;
    byId("count").textContent = onlineResults.length + " online photos loaded";
    return;
  }
  const terms = normalizeSearch(search.value).filter((term) => !ignoredWords.has(term) || term === "space").map((term) => termAliases[term] ?? term);
  const tone = byId("tone").value;
  const clockFriendly = byId("clock-friendly").checked;
  const collection = collections.find((entry) => entry.id === activeCollection);
  const libraryIds = activeCollection === savedName ? favorites : new Set(collection?.ids ?? []);
  const catalog = savedOnly ? [...keptDesigns, ...items, ...Object.values(savedPhotos)] : items;
  visible = catalog.filter((item) => {
    const words = searchable(item);
    return (category === "All" || category === item.category)
      && (!savedOnly || (activeCollection === designsName ? item.kept : libraryIds.has(item.id)))
      && (!tone || words.includes(tone))
      && (!clockFriendly || words.includes("clock"))
      && terms.every((term) => words.includes(term));
  });
  byId("collection-title").textContent = savedOnly ? "Your library" : "Discover";
  byId("library-tools").hidden = !savedOnly;
  byId("collection-rename").hidden = !collection;
  byId("collection-delete").hidden = !collection;
  byId("more").hidden = visible.length <= displayLimit;
  byId("count").textContent = `${visible.length} wallpaper${visible.length === 1 ? "" : "s"}`;
  byId("empty").hidden = visible.length > 0;
  byId("empty").querySelector("h3").textContent = savedOnly && !terms.length && category === "All" ? "Nothing in this collection yet" : "No matching wallpapers";
  byId("empty").querySelector("p").textContent = savedOnly && !terms.length && category === "All" ? "Save a wallpaper from the gallery or keep a design from Studio." : "Try another search or category.";
  gallery.replaceChildren();
  cardButtons.clear();

  visible.slice(0, displayLimit).forEach((item, index) => appendWallpaperCard(item, index, visible));
}

function appendWallpaperCard(item, index, group) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = item.id;
    card.style.setProperty("--swatch", item.color);
    const open = document.createElement("button");
    open.className = "card-open";
    const thumb = document.createElement("img");
    thumb.className = "card-art";
    thumb.alt = "";
    thumb.loading = index < 6 ? "eager" : "lazy";
    thumb.decoding = "async";
    thumb.src = art(item, true);
    const title = document.createElement("span");
    title.className = "card-title";
    title.textContent = item.title;
    const label = document.createElement("span");
    label.className = "card-category";
    label.textContent = item.category;
    open.append(thumb, title, label);
    open.addEventListener("click", () => openPreview(item, group, open));
    const heart = document.createElement("button");
    heart.className = "icon-button card-save";
    heart.innerHTML = icon("heart");
    updateFavoriteButton(heart, item);
    heart.addEventListener("click", () => toggleFavorite(item));
    cardButtons.set(item.id, heart);
    card.append(open, heart);
    gallery.append(card);
}

let online = false;
let onlineResults = [];
let onlineContinuation = {};
let onlineController;
let onlineSearchTimer;
let onlineQuery = "";
const onlineStatus = byId("online-status");
const onlineMore = byId("online-more");

function cancelOnlineSearch() {
  clearTimeout(onlineSearchTimer);
  onlineController?.abort();
  onlineController = null;
}
function selectSource(next) {
  cancelOnlineSearch();
  online = next;
  savedOnly = false;
  category = "All";
  displayLimit = limitStep;
  updateSavedHeader();
  updateFilters();
  if (online) scheduleOnlineSearch(true);
  else renderGallery();
}
byId("built-in").addEventListener("click", () => selectSource(false));
byId("online-photos").addEventListener("click", () => selectSource(true));
byId("online-controls").addEventListener("submit", (event) => {
  event.preventDefault();
  scheduleOnlineSearch(true);
});
byId("online-portrait").addEventListener("change", () => scheduleOnlineSearch(true));

function scheduleOnlineSearch(immediate = false) {
  cancelOnlineSearch();
  onlineResults = [];
  onlineContinuation = {};
  onlineQuery = search.value.trim() || "wildlife photography";
  gallery.replaceChildren();
  cardButtons.clear();
  onlineMore.hidden = true;
  onlineStatus.textContent = "Searching Wikimedia Commons…";
  renderGallery();
  if (immediate) loadOnlinePage();
  else onlineSearchTimer = setTimeout(loadOnlinePage, 450);
}
async function loadOnlinePage() {
  if (!online || savedOnly || !onlineContinuation) return;
  if (onlineController && !onlineController.signal.aborted) return;
  const controller = new AbortController();
  onlineController = controller;
  const timeout = setTimeout(() => controller.abort(), 16000);
  onlineMore.disabled = true;
  onlineMore.hidden = true;
  onlineStatus.textContent = "Searching Wikimedia Commons…";
  try {
    let pages = 0;
    let found = false;
    do {
      const result = await searchCommons(onlineQuery, onlineContinuation, byId("online-portrait").checked, controller.signal);
      if (controller.signal.aborted) return;
      onlineContinuation = result.continuation;
      const known = new Set(onlineResults.map(({ id }) => id));
      const fresh = result.items.filter(({ id }) => !known.has(id));
      fresh.forEach((item) => {
        onlineResults.push(item);
        appendWallpaperCard(item, onlineResults.length - 1, onlineResults);
      });
      pages++;
      found = fresh.length > 0;
      if (found) break;
    } while (onlineContinuation && pages < 3);
    renderGallery();
    onlineStatus.textContent = onlineContinuation ? (onlineResults.length ? "" : "No suitable photos in these results. Load more or try a broader search.") :
      onlineResults.length ? "You’ve reached the end of these results." : "No matching photos. Try a broader query or turn off Portrait only.";
    onlineMore.textContent = "Load more photos";
    onlineMore.dataset.auto = String(found);
    onlineMore.hidden = !onlineContinuation;
  } catch {
    if (onlineController !== controller || !online || savedOnly) return;
    onlineStatus.textContent = "Wikimedia Commons couldn’t load. Try again in a moment.";
    onlineMore.textContent = "Retry";
    onlineMore.hidden = false;
  } finally {
    clearTimeout(timeout);
    if (onlineController === controller) {
      onlineController = null;
      onlineMore.disabled = false;
    }
  }
}
onlineMore.addEventListener("click", loadOnlinePage);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || onlineMore.hidden || onlineMore.disabled || onlineMore.textContent === "Retry") return;
    if (onlineMore.dataset.auto !== "true") return;
    loadOnlinePage();
  });
  observer.observe(onlineMore);
}

const filterButtons = ["All", "Wildlife", "Action", "Outdoors", "Illustration", "Material", "Geometric", "Patterns", "Abstract", "City", "Space"].map((label) => {
  const btn = document.createElement("button");
  btn.className = "filter";
  btn.dataset.label = label;
  btn.textContent = label === "All" ? "All wallpapers" : label;
  btn.setAttribute("aria-pressed", String(category === label));
  btn.addEventListener("click", () => { category = label; displayLimit = limitStep; updateFilters(); renderGallery(); });
  byId("filters").append(btn);
  return { label, btn };
});

function updateFilters() {
  filterButtons.forEach(({ label, btn }) => btn.setAttribute("aria-pressed", String(category === label)));
}

byId("saved").addEventListener("click", () => {
  cancelOnlineSearch();
  online = false;
  savedOnly = !savedOnly;
  displayLimit = limitStep;
  category = "All";
  search.value = "";
  byId("tone").value = "";
  byId("clock-friendly").checked = false;
  updateSavedHeader();
  updateFilters();
  renderGallery();
  byId("collection").scrollIntoView();
});
byId("reset").addEventListener("click", () => {
  savedOnly = false;
  displayLimit = limitStep;
  category = "All";
  search.value = "";
  byId("tone").value = "";
  byId("clock-friendly").checked = false;
  updateSavedHeader();
  updateFilters();
  renderGallery();
  filterButtons[0].btn.focus();
});
search.addEventListener("input", () => {
  if (online && !savedOnly) scheduleOnlineSearch();
  else { displayLimit = limitStep; renderGallery(); }
});
search.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && online && !savedOnly) {
    event.preventDefault();
    scheduleOnlineSearch(true);
  }
});
["tone", "clock-friendly"].forEach((id) => byId(id).addEventListener("change", () => {
  displayLimit = limitStep;
  renderGallery();
}));
byId("more").addEventListener("click", () => {
  const nextIndex = displayLimit;
  displayLimit += limitStep;
  renderGallery();
  gallery.children[nextIndex]?.querySelector(".card-open").focus({ preventScroll: true });
});
byId("hero-wildlife").addEventListener("click", () => {
  cancelOnlineSearch();
  online = false;
  savedOnly = false;
  displayLimit = limitStep;
  category = "Wildlife";
  search.value = "";
  byId("tone").value = "";
  byId("clock-friendly").checked = false;
  updateSavedHeader();
  updateFilters();
  renderGallery();
  byId("collection").scrollIntoView();
});

function updateCollectionOptions() {
  const picker = byId("library-collection");
  picker.replaceChildren(new Option("Favorites", savedName), new Option("My designs", designsName));
  const addTo = byId("wall-collection");
  const previous = addTo.value;
  addTo.replaceChildren(new Option("Choose collection", ""));
  for (const { name, id } of collections) {
    picker.add(new Option(name, id));
    addTo.add(new Option(name, id));
  }
  addTo.add(new Option("+ New collection", "new"));
  if (Array.from(addTo.options).some(({ value }) => value === previous)) addTo.value = previous;
  picker.value = activeCollection;
}
byId("library-collection").addEventListener("change", (event) => {
  activeCollection = event.target.value;
  displayLimit = limitStep;
  category = "All";
  search.value = "";
  byId("tone").value = "";
  byId("clock-friendly").checked = false;
  updateFilters();
  renderGallery();
});

const collectionDialog = byId("collection-dialog");
let collectionAction;
let pendingCollectionItem;

function editCollection(action, item = null) {
  collectionAction = action;
  pendingCollectionItem = item;
  const old = collections.find(({ id }) => id === activeCollection);
  const removing = action === "delete";
  byId("collection-name-label").hidden = removing;
  byId("collection-name").required = !removing;
  byId("collection-name").value = action === "rename" ? old.name : "";
  byId("collection-dialog-title").textContent = action === "new" ? "New collection" : action === "rename" ? "Rename collection" : "Delete collection?";
  byId("collection-dialog-note").textContent = removing ? `“${old.name}” will be removed from your library. Its wallpapers can still be found in the gallery or your other collections.` : "";
  byId("collection-submit").textContent = removing ? "Delete collection" : "Save collection";
  collectionDialog.showModal();
  if (!removing) byId("collection-name").focus();
}
byId("collection-new").addEventListener("click", () => editCollection("new"));
byId("collection-rename").addEventListener("click", () => editCollection("rename"));
byId("collection-delete").addEventListener("click", () => editCollection("delete"));
byId("collection-close").addEventListener("click", () => collectionDialog.close());

byId("collection-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = byId("collection-name").value.trim();
  if (collectionAction === "delete") {
    collections.splice(collections.findIndex(({ id }) => id === activeCollection), 1);
    activeCollection = savedName;
  } else if (name && !collections.some((entry) => entry.name.toLowerCase() === name.toLowerCase() && (collectionAction === "new" || entry.id !== activeCollection))) {
    if (collectionAction === "new") {
      const id = `collection-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      collections.push({ id, name, ids: pendingCollectionItem ? [pendingCollectionItem.id] : [] });
      if (pendingCollectionItem) {
        storePhoto(pendingCollectionItem);
        byId("wall-status").textContent = `Added to ${name}.`;
        updateCollectionOptions();
        byId("wall-collection").value = id;
        updateCollectionAction();
      }
      else activeCollection = id;
    } else collections.find(({ id }) => id === activeCollection).name = name;
  } else {
    byId("collection-dialog-note").textContent = "Enter a collection name you haven’t used before.";
    return;
  }
  storage.write("fieldglass-collections", collections);
  updateCollectionOptions();
  if (savedOnly) renderGallery();
  collectionDialog.close();
});

byId("wall-collection-add").addEventListener("click", () => {
  const id = byId("wall-collection").value;
  if (id === "new") {
    editCollection("new", current);
    return;
  }
  const collection = collections.find((entry) => entry.id === id);
  if (!collection) {
    byId("wall-status").textContent = "Choose a collection first.";
    return;
  }
  const index = collection.ids.indexOf(current.id);
  if (index === -1) collection.ids.push(current.id);
  else collection.ids.splice(index, 1);
  storePhoto(current);
  storage.write("fieldglass-collections", collections);
  byId("wall-status").textContent = index === -1 ? `Added to ${collection.name}.` : `Removed from ${collection.name}.`;
  updateCollectionAction();
  if (savedOnly) renderGallery();
});

function updateCollectionAction() {
  const collection = collections.find((entry) => entry.id === byId("wall-collection").value);
  byId("wall-collection-add").textContent = collection?.ids.includes(current?.id) ? "Remove" : "Add";
}
byId("wall-collection").addEventListener("change", updateCollectionAction);

function updateClocks() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-GB", { weekday: "short", month: "short", day: "numeric" }).format(now);
  const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
  byId("phone-date").textContent = date;
  byId("phone-clock").textContent = clock;
}

function openPreview(item, group, trigger) {
  previewTrigger = trigger;
  sequence = group.slice();
  updateClocks();
  setWallpaper(item);
  preview.showModal();
}

function setWallpaper(item) {
  current = item;
  byId("wall-title").textContent = item.title;
  byId("wall-category").textContent = item.category;
  byId("wall-note").textContent = item.note ?? "";
  const credit = byId("photo-credit");
  credit.hidden = !item.remote;
  if (item.remote) {
    byId("credit-name").textContent = item.remote.creator + " · " + item.remote.license;
    byId("credit-source").href = item.remote.source;
  }
  byId("phone").style.backgroundColor = item.color;
  byId("wall-image").src = art(item, true);
  byId("wall-image").alt = item.title;
  resetWallEdits();
  prepareWallPhoto(item);
  byId("remix").hidden = !item.settings;
  byId("remove-design").hidden = !item.kept;
  updateCollectionAction();
  updateFavoriteButton(byId("save-wall"), item);
  const index = sequence.indexOf(item);
  byId("previous").disabled = index < 1;
  byId("next").disabled = index >= sequence.length - 1;
}
function navigate(delta) {
  const target = sequence[sequence.indexOf(current) + delta];
  if (target) setWallpaper(target);
}
byId("previous").addEventListener("click", () => navigate(-1));
byId("next").addEventListener("click", () => navigate(1));
byId("close").addEventListener("click", () => preview.close());
byId("save-wall").addEventListener("click", () => toggleFavorite(current));
document.querySelectorAll("[data-feature]").forEach((button) => {
  const item = items.find(({ id }) => id === button.dataset.feature);
  const image = button.querySelector("img");
  if (image) image.src = art(item, true);
  button.addEventListener("click", () => openPreview(item, items, button));
});
byId("random").addEventListener("click", () => {
  const choices = online && onlineResults.length ? onlineResults : visible.length ? visible : items;
  const remaining = choices.filter((item) => item !== current);
  const available = remaining.length ? remaining : choices;
  openPreview(available[Math.floor(Math.random() * available.length)], choices, byId("random"));
});
preview.addEventListener("close", () => {
  if (preview.open) return;
  wallRequest++;
  clearTimeout(editTimer);
  if (wallUrl) URL.revokeObjectURL(wallUrl);
  wallUrl = undefined;
  if (!studio.open) (previewTrigger?.isConnected ? previewTrigger : byId("saved")).focus();
});
preview.addEventListener("keydown", (event) => {
  if (event.target.matches("input[type=radio]")) return;
  if (event.key === "ArrowLeft") navigate(-1);
  if (event.key === "ArrowRight") navigate(1);
});

document.querySelectorAll("[name=mode]").forEach((radio) => {
  radio.addEventListener("change", () => { byId("phone").dataset.mode = radio.value; });
});
const mockApps = ["☀", "◉", "✿", "✉", "♫", "↗", "☁", "◈", "☎", "◍", "☻", "▣"];
const mockColors = ["#385d93", "#465d46", "#a95170", "#376b9b", "#ad3e4b", "#237e74", "#4869ad", "#8f653b", "#28754c", "#294c8a", "#248157", "#455060"];
mockApps.forEach((glyph, index) => {
  const app = document.createElement("span");
  app.className = "mock-app";
  app.textContent = glyph;
  app.style.backgroundColor = mockColors[index];
  byId(index < 8 ? "app-grid" : "app-dock").append(app);
});

const studio = byId("studio");
const studioFields = ["design", "background", "accent", "third", "scale", "angle", "depth"];
const studioDefaults = wallpaperPresets[8].settings;
const previousDesign = { ...studioDefaults, ...storage.read("fieldglass-studio", {}) };
let seed = previousDesign.seed;
const patternsSelect = byId("design");
const patternOptions = [["solid", "Color · Solid Color"], ...atlasPatterns.map(([id, title, group]) => [id, `${group} · ${title}`]),
  ["orbit", "Abstract · Orbit"], ["fold", "Abstract · Fold"], ["horizon", "Abstract · Horizon"], ["grain", "Abstract · Color Field"]];
patternOptions.forEach(([id, title]) => patternsSelect.add(new Option(title, id)));
function loadStudio(settings) {
  studioFields.forEach((id) => { byId(id).value = settings[id] ?? studioDefaults[id]; });
  seed = settings.seed ?? studioDefaults.seed;
}
loadStudio(previousDesign);
function studioSettings() {
  return Object.fromEntries([...studioFields.map((id) => [id, byId(id).value]), ["seed", seed]]);
}
const paletteButtons = atlasPalettes.map(([name, background, accent, third]) => {
  const button = document.createElement("button");
  button.className = "palette-chip";
  button.title = name;
  button.setAttribute("aria-label", name + " palette");
  button.style.background = `conic-gradient(${background} 0 33%, ${accent} 33% 66%, ${third} 66% 100%)`;
  button.addEventListener("click", () => applyPalette(background, accent, third));
  byId("palettes").append(button);
  return { button, background, accent, third };
});
function applyPalette(background, accent, third) {
  byId("background").value = background;
  byId("accent").value = accent;
  byId("third").value = third;
  refreshStudio();
}
const studioImage = byId("studio-full-image");
const studioShare = byId("studio-share");
const studioStatus = byId("studio-status");
let exportVersion = 0;
let exportTimer;
let exportUrl;
let exportFile;

function resetStudioExport() {
  exportVersion++;
  clearTimeout(exportTimer);
  if (exportUrl) URL.revokeObjectURL(exportUrl);
  exportUrl = undefined;
  exportFile = undefined;
  studioImage.hidden = true;
  studioImage.removeAttribute("src");
  byId("studio-image").hidden = false;
  studioShare.disabled = true;
  studioStatus.textContent = "Preparing your JPEG…";
}

let lastPattern = previousDesign.design === "solid" ? "paper" : previousDesign.design;
byId("pattern-mode").addEventListener("click", () => {
  if (patternsSelect.value === "solid") patternsSelect.value = lastPattern;
  refreshStudio();
});
byId("solid-mode").addEventListener("click", () => {
  if (patternsSelect.value !== "solid") lastPattern = patternsSelect.value;
  patternsSelect.value = "solid";
  refreshStudio();
});

function refreshStudio() {
  resetStudioExport();
  const settings = studioSettings();
  drawAtlasPattern(byId("studio-image"), settings);
  const solid = settings.design === "solid";
  byId("pattern-mode").setAttribute("aria-pressed", String(!solid));
  byId("solid-mode").setAttribute("aria-pressed", String(solid));
  patternsSelect.closest("label").hidden = solid;
  byId("accent").closest("label").hidden = solid;
  byId("variation").hidden = solid;
  if (!solid) lastPattern = settings.design;
  const style = patternInfo.get(settings.design);
  byId("pattern-controls").hidden = !style;
  byId("depth-label").hidden = style?.[2] !== "Material";
  byId("third").closest("label").hidden = !style;
  paletteButtons.forEach(({ button, background, accent, third }) => {
    button.setAttribute("aria-pressed", String(background === settings.background && accent === settings.accent && third === settings.third));
  });
  storage.write("fieldglass-studio", settings);
  const version = exportVersion;
  exportTimer = setTimeout(() => prepareStudioPhoto(settings, version), 140);
}
function openStudio() {
  studio.showModal();
  refreshStudio();
}
byId("studio-open").addEventListener("click", openStudio);
byId("remix").addEventListener("click", () => {
  loadStudio(current.settings);
  openStudio();
  preview.close();
});
byId("studio-close").addEventListener("click", () => studio.close());
studioFields.forEach((id) => byId(id).addEventListener("input", refreshStudio));
byId("variation").addEventListener("click", () => {
  seed = Math.floor(Math.random() * 1000000);
  refreshStudio();
});
byId("palette").addEventListener("click", () => {
  const candidates = atlasPalettes.filter(([, background, accent, third]) => background !== byId("background").value || accent !== byId("accent").value || third !== byId("third").value);
  const [, background, accent, third] = candidates[Math.floor(Math.random() * candidates.length)];
  applyPalette(background, accent, third);
});
studio.addEventListener("close", () => { if (!studio.open) resetStudioExport(); });
byId("studio-save").addEventListener("click", () => {
  const settings = studioSettings();
  if (settings.design === "solid") Object.assign(settings, { accent: "", third: "", scale: 100, angle: 0, depth: 0, seed: 0 });
  const existing = keptDesigns.find((item) => Object.keys(settings).every((key) => String(item.settings[key]) === String(settings[key])));
  if (existing) {
    studioStatus.textContent = "This design is already in Library → My designs.";
    return;
  }
  const title = patternOptions.find(([id]) => id === settings.design)[1].split(" · ")[1];
  keptDesigns.unshift({
    id: `design-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, kept: true, settings,
    category: patternInfo.get(settings.design)?.[2] ?? "Abstract", color: settings.background,
    note: "Made in your Wallpaper Studio.", tags: "custom studio",
  });
  storage.write("fieldglass-kept-designs", keptDesigns);
  setTimeout(() => { if (studio.open) studioStatus.textContent = "Saved in Library → My designs."; }, 0);
  if (savedOnly) renderGallery();
});
byId("remove-design").addEventListener("click", () => {
  if (!current.kept || !confirm("Delete this saved Studio design?")) return;
  const id = current.id;
  keptDesigns.splice(keptDesigns.findIndex((item) => item.id === id), 1);
  favorites.delete(id);
  collections.forEach((collection) => { collection.ids = collection.ids.filter((entry) => entry !== id); });
  storage.write("fieldglass-kept-designs", keptDesigns);
  storage.write("fieldglass-favorites", [...favorites]);
  storage.write("fieldglass-collections", collections);
  updateSavedHeader();
  preview.close();
  renderGallery();
});

function wallpaperJpeg(settings) {
  const canvas = document.createElement("canvas");
  canvas.width = 1320;
  canvas.height = 2868;
  drawAtlasPattern(canvas, settings);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .96));
}

let wallFile;
let wallUrl;
let wallRequest = 0;
const wallShare = byId("wall-share");
const wallStatus = byId("wall-status");

const editDefaults = { zoom: 100, x: 0, y: 0, blur: 0, dim: 0 };
let editTimer;
const wallEdits = Object.entries(editDefaults).map(([name, value]) => ({ name, value, input: byId(`wall-${name}`) }));
function readWallEdits() {
  return Object.fromEntries(wallEdits.map(({ name, input }) => [name, Number(input.value)]));
}
function applyEditPreview() {
  const { zoom, x, y, blur, dim } = readWallEdits();
  const extra = (zoom - 100) / 2;
  const image = byId("wall-image");
  image.style.transform = `translate(${x * extra / 100}%, ${y * extra / 100}%) scale(${zoom / 100})`;
  image.style.filter = `blur(${blur / 5}px) brightness(${1 - dim / 100})`;
}
function resetWallEdits() {
  clearTimeout(editTimer);
  wallEdits.forEach(({ input, value }) => { input.value = value; });
  applyEditPreview();
}
wallEdits.forEach(({ input }) => input.addEventListener("input", () => {
  applyEditPreview();
  wallShare.disabled = true;
  byId("open-image").hidden = true;
  wallRequest++;
  clearTimeout(editTimer);
  editTimer = setTimeout(() => { if (preview.open) prepareWallPhoto(current); }, 150);
}));

async function editedJpeg(blob, edits) {
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1320;
    canvas.height = 2868;
    const { width, height } = canvas;
    const { zoom, x, y, blur, dim } = edits;
    const context = canvas.getContext("2d", { alpha: false });
    const extra = (zoom - 100) / 200;
    const scale = zoom / 100;
    const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const fittedWidth = image.naturalWidth * cover * scale;
    const fittedHeight = image.naturalHeight * cover * scale;
    context.drawImage(image, (width - fittedWidth) / 2 + x / 100 * extra * width,
      (height - fittedHeight) / 2 + y / 100 * extra * height, fittedWidth, fittedHeight);
    if (blur) {
      // Two resampling passes work in Safari even where CanvasRenderingContext2D.filter is unavailable.
      const sample = document.createElement("canvas");
      sample.width = Math.round(width / (1 + blur * .48));
      sample.height = Math.round(height / (1 + blur * .48));
      const sampler = sample.getContext("2d");
      sampler.imageSmoothingQuality = "high";
      sampler.drawImage(canvas, 0, 0, sample.width, sample.height);
      context.imageSmoothingQuality = "high";
      context.drawImage(sample, 0, 0, width, height);
    }
    if (dim) {
      context.fillStyle = `rgba(0,0,0,${dim / 100})`;
      context.fillRect(0, 0, width, height);
    }
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .95));
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function prepareWallPhoto(item) {
  const requested = ++wallRequest;
  const edits = readWallEdits();
  const hasEdits = Object.entries(editDefaults).some(([name, value]) => edits[name] !== value);
  if (wallUrl) URL.revokeObjectURL(wallUrl);
  wallUrl = undefined;
  wallFile = undefined;
  wallShare.disabled = true;
  wallStatus.textContent = "";
  const openImage = byId("open-image");
  openImage.hidden = Boolean(item.settings) || hasEdits;
  if (!item.settings) openImage.href = art(item);
  try {
    let blob;
    if (item.settings) blob = await wallpaperJpeg(item.settings);
    else {
      const response = await fetch(art(item));
      if (!response.ok) throw new Error("Image unavailable");
      blob = await response.blob();
    }
    if (requested !== wallRequest) return;
    if ((hasEdits || item.remote) && blob?.type.startsWith("image/")) blob = await editedJpeg(blob, edits);
    if (requested !== wallRequest) return;
    if (blob?.type !== "image/jpeg") throw new Error("Image unavailable");
    wallFile = new File([blob], `fieldglass-${item.id}.jpg`, { type: "image/jpeg" });
    if (item.settings || hasEdits || item.remote) {
      wallUrl = URL.createObjectURL(blob);
      openImage.href = wallUrl;
      openImage.hidden = false;
    }
    wallShare.disabled = false;
  } catch {
    if (requested === wallRequest) wallStatus.textContent = "The full-size image is unavailable. Try again when online.";
  }
}
wallShare.addEventListener("click", async () => {
  if (!wallFile) return;
  const version = wallRequest;
  try {
    if (navigator.share && navigator.canShare?.({ files: [wallFile] })) {
      await navigator.share({ files: [wallFile] });
      return;
    }
  } catch (error) {
    if (error.name === "AbortError" || version !== wallRequest) return;
  }
  wallStatus.textContent = "Open the full-size image, then touch and hold it and choose Save Image.";
  byId("open-image").focus();
});

const savePhotoHint = "Touch and hold the image above, then choose Save Image or Save to Photos. If the menu is unavailable, open Fieldglass in Safari.";

async function prepareStudioPhoto(settings, version) {
  const blob = await wallpaperJpeg(settings);
  if (version !== exportVersion) return;
  if (blob?.type !== "image/jpeg") {
    studioStatus.textContent = "The JPEG could not be prepared. Change a setting to try again.";
    return;
  }
  const filename = `fieldglass-${settings.design}-${settings.seed}-1320x2868.jpg`;
  exportFile = new File([blob], filename, { type: "image/jpeg" });
  exportUrl = URL.createObjectURL(blob);
  studioImage.src = exportUrl;
  byId("studio-image").hidden = true;
  studioImage.hidden = false;
  studioShare.disabled = false;
  if (studioStatus.textContent === "Preparing your JPEG…") {
    studioStatus.textContent = navigator.share && navigator.canShare?.({ files: [exportFile] })
      ? "Choose Save Image in the share sheet."
      : savePhotoHint;
  }
}

studioShare.addEventListener("click", async () => {
  if (!exportFile) return;
  const version = exportVersion;
  try {
    if (navigator.share && navigator.canShare?.({ files: [exportFile] })) {
      await navigator.share({ files: [exportFile] });
      return;
    }
  } catch (error) {
    if (error.name === "AbortError" || version !== exportVersion) return;
  }
  studioStatus.textContent = savePhotoHint;
  studioImage.scrollIntoView({ block: "nearest" });
});

const install = byId("install");
byId("install-url").href = new URL("./", location.href);
byId("install-open").addEventListener("click", () => install.showModal());
byId("install-close").addEventListener("click", () => install.close());
if (navigator.standalone || matchMedia("(display-mode: standalone)").matches) byId("install-open").hidden = true;
[preview, studio, install, collectionDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

updateClocks();
updateCollectionOptions();
updateSavedHeader();
renderGallery();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
