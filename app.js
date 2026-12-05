(function () {
  "use strict";

  const STORAGE_KEY = "colony_lost_found_v2";
  const THEME_KEY = "colony_lf_theme_v1";
  const LANG_KEY = "colony_lf_lang_v1";

  const ROAD_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const SAT_TILE_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{x}/{y}";

  const STOP_WORDS = new Set([
    "the", "and", "for", "with", "near", "from", "left", "lost", "found",
    "item", "this", "that", "has", "have", "was", "were", "are", "into",
    "inside", "outside", "small", "big", "one", "two", "block", "room",
    "very", "some", "around", "about", "there", "here"
  ]);

  const CATEGORY_ICONS = {
    Electronics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="10" x2="10" y2="10"></line><line x1="14" y1="10" x2="16" y2="10"></line><line x1="8" y1="14" x2="10" y2="14"></line><line x1="14" y1="14" x2="16" y2="14"></line><line x1="8" y1="18" x2="16" y2="18"></line></svg>`,
    "Bottles/Tiffins": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3V2z"></path><path d="M9 5h6"></path><path d="M7 13h10"></path></svg>`,
    "ID/Cards": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><circle cx="8" cy="12" r="2.2"></circle><path d="M13 10h6"></path><path d="M13 14h4"></path></svg>`,
    Keys: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"></circle><path d="m21 2-9.6 9.6"></path><path d="m15.5 7.5 3 3L22 7l-3-3"></path></svg>`,
    "Books/Stationery": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    Other: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`
  };

  // App state
  let items = [];
  let currentLang = "en";
  let currentTheme = "light";
  let activeBoard = "active"; // 'active' | 'map' | 'resolved'
  let statusFilter = "all"; // 'all' | 'lost' | 'found'
  let categoryFilter = "all";
  let searchQuery = "";
  let uploadedPhotoDataUrl = "";
  let highlightedMatchIds = new Set();

  // GPS Picker State
  let pickedCoords = null; // { lat, lng } | null
  const mapControllers = {
    picker: { map: null, roadLayer: null, satLayer: null, marker: null, layer: "road" },
    explorer: { map: null, roadLayer: null, satLayer: null, markersGroup: null, layer: "road" },
    viewer: { map: null, roadLayer: null, satLayer: null, marker: null, layer: "road", coords: null }
  };

  // DOM References
  const htmlRoot = document.documentElement;
  const listingsSection = document.getElementById("listingsSection");
  const mapExplorerSection = document.getElementById("mapExplorerSection");
  const listingsGrid = document.getElementById("listingsGrid");
  const emptyState = document.getElementById("emptyState");
  const emptyStateTitle = document.getElementById("emptyStateTitle");
  const emptyStateDesc = document.getElementById("emptyStateDesc");

  const statLost = document.getElementById("statLost");
  const statFound = document.getElementById("statFound");
  const statResolved = document.getElementById("statResolved");
  const activeCount = document.getElementById("activeCount");
  const resolvedCount = document.getElementById("resolvedCount");

  const navPills = document.querySelectorAll(".nav-pill[data-board]");
  const statusFilterGroup = document.getElementById("statusFilterGroup");
  const statusChips = document.querySelectorAll(".filter-chip");
  const categorySelect = document.getElementById("categoryFilter");
  const searchInput = document.getElementById("searchInput");

  const languageSelect = document.getElementById("languageSelect");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const helpBtn = document.getElementById("helpBtn");
  const helpModal = document.getElementById("helpModal");

  // Smart match / similarity banner
  const smartMatchBanner = document.getElementById("smartMatchBanner");
  const smartMatchHeading = document.getElementById("smartMatchHeading");
  const smartMatchSubtext = document.getElementById("smartMatchSubtext");
  const smartMatchList = document.getElementById("smartMatchList");
  const dismissSmartMatchBtn = document.getElementById("dismissSmartMatchBtn");

  // Post Modal
  const postModal = document.getElementById("postModal");
  const openPostModalBtn = document.getElementById("openPostModalBtn");
  const postItemForm = document.getElementById("postItemForm");
  const itemNameInput = document.getElementById("itemName");
  const itemCategoryInput = document.getElementById("itemCategory");
  const itemLocationInput = document.getElementById("itemLocation");
  const itemDateTimeInput = document.getElementById("itemDateTime");
  const itemDescriptionInput = document.getElementById("itemDescription");
  const itemPhotoInput = document.getElementById("itemPhoto");
  const photoPreviewWrap = document.getElementById("photoPreviewWrap");
  const photoPreviewImg = document.getElementById("photoPreviewImg");
  const removePhotoBtn = document.getElementById("removePhotoBtn");
  const selectedFileName = document.getElementById("selectedFileName");
  let selectedPhotoName = "";
  const contactSecretInput = document.getElementById("contactSecret");
  const itemPinInput = document.getElementById("itemPin");
  const postFormError = document.getElementById("postFormError");
  const liveMatchBox = document.getElementById("liveMatchBox");
  const liveMatchLabel = document.getElementById("liveMatchLabel");
  const liveMatchList = document.getElementById("liveMatchList");

  // GPS Picker DOM
  const gpsSearchInput = document.getElementById("gpsSearchInput");
  const gpsSearchBtn = document.getElementById("gpsSearchBtn");
  const useMyGpsBtn = document.getElementById("useMyGpsBtn");
  const pickedCoordsDisplay = document.getElementById("pickedCoordsDisplay");
  const clearCoordsBtn = document.getElementById("clearCoordsBtn");

  // Map Viewer Modal
  const mapViewerModal = document.getElementById("mapViewerModal");
  const viewerItemName = document.getElementById("viewerItemName");
  const viewerItemCoords = document.getElementById("viewerItemCoords");

  // Connect Modal
  const connectModal = document.getElementById("connectModal");
  const connectForm = document.getElementById("connectForm");
  const connectItemId = document.getElementById("connectItemId");
  const connectItemSummary = document.getElementById("connectItemSummary");
  const senderNameInput = document.getElementById("senderName");
  const senderContactInput = document.getElementById("senderContact");
  const senderMessageInput = document.getElementById("senderMessage");
  const connectFormError = document.getElementById("connectFormError");

  // PIN Modal
  const pinModal = document.getElementById("pinModal");
  const pinModalTitle = document.getElementById("pinModalTitle");
  const pinModalDesc = document.getElementById("pinModalDesc");
  const pinForm = document.getElementById("pinForm");
  const pinItemId = document.getElementById("pinItemId");
  const pinActionType = document.getElementById("pinActionType");
  const verifyPinInput = document.getElementById("verifyPinInput");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");
  const pinSubmitRow = document.getElementById("pinSubmitRow");
  const pinFormError = document.getElementById("pinFormError");
  const unlockedMessagesSection = document.getElementById("unlockedMessagesSection");
  const posterSecretReveal = document.getElementById("posterSecretReveal");
  const messagesList = document.getElementById("messagesList");

  const resetDemoBtn = document.getElementById("resetDemoBtn");
  const toastContainer = document.getElementById("toastContainer");

  const i18n = window.LF_I18N;

  function t(key) {
    return i18n ? i18n.t(currentLang, key) : key;
  }

  function tCat(cat) {
    return i18n ? i18n.tCategory(currentLang, cat) : cat;
  }

  function hashPin(pin) {
    let hash = 2166136261;
    const salted = "lf-colony-" + String(pin);
    for (let i = 0; i < salted.length; i++) {
      hash ^= salted.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return date.toLocaleString(currentLang === "en" ? undefined : currentLang, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function toLocalInputValue(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return (
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate()) +
      "T" +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes())
    );
  }

  function showToast(message, variant = "default") {
    const toast = document.createElement("div");
    toast.className = "toast" + (variant !== "default" ? ` toast-${variant}` : "");
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3600);
  }

  // Theme management
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlRoot.setAttribute("data-theme", currentTheme);
    const moon = themeToggleBtn.querySelector(".icon-moon");
    const sun = themeToggleBtn.querySelector(".icon-sun");
    if (moon && sun) {
      moon.classList.toggle("hidden", currentTheme === "dark");
      sun.classList.toggle("hidden", currentTheme === "light");
    }
    try {
      localStorage.setItem(THEME_KEY, currentTheme);
    } catch (e) {}
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    if (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      saved = "dark";
    }
    applyTheme(saved || "light");
  }

  // Language management
  function initLanguages() {
    if (!i18n) return;
    languageSelect.innerHTML = i18n.languages
      .map((l) => `<option value="${l.code}">${escapeHtml(l.label)}</option>`)
      .join("");

    let savedLang = "en";
    try {
      savedLang = localStorage.getItem(LANG_KEY) || "en";
    } catch (e) {}
    currentLang = i18n.languages.some((l) => l.code === savedLang) ? savedLang : "en";
    languageSelect.value = currentLang;
    applyTranslations();
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    // Translate category dropdown options cleanly while keeping internal category values
    [categorySelect, itemCategoryInput].forEach((sel) => {
      Array.from(sel.options).forEach((opt) => {
        if (opt.value === "all") opt.textContent = t("allCategories");
        else opt.textContent = tCat(opt.value);
      });
    });

    if (selectedPhotoName) selectedFileName.textContent = selectedPhotoName;
    if (!pickedCoords) pickedCoordsDisplay.textContent = t("noPinSet");

    renderListings();
    if (activeBoard === "map") refreshExplorerMarkers();
  }

  // Sample realistic multi-school & colony items with GPS coordinates
  function getSampleItems() {
    const now = Date.now();
    const hoursAgo = (h) => new Date(now - h * 3600 * 1000).toISOString();
    const defaultPinHash = hashPin("1234");

    return [
      {
        id: "sample-1",
        type: "found",
        name: "Blue Milton Insulated Water Bottle",
        category: "Bottles/Tiffins",
        location: "Greenfield High — Basketball Court Bench",
        coords: { lat: 28.6145, lng: 77.2092 },
        dateTime: hoursAgo(2),
        description: "Navy blue steel water bottle with a small planet sticker near the screw cap.",
        photo: "",
        contactSecret: "Security Desk / Guard Room (Ext. 104)",
        pinHash: defaultPinHash,
        status: "active",
        createdAt: hoursAgo(2),
        returnedAt: null,
        messages: [
          {
            id: "msg-sample-1",
            senderName: "Ananya (Grade 8A)",
            senderContact: "ananya.parent@example.com",
            message: "I think this is mine! The sticker is Saturn with a blue ring.",
            sentAt: hoursAgo(1)
          }
        ]
      },
      {
        id: "sample-2",
        type: "lost",
        name: "Casio fx-991EX Scientific Calculator",
        category: "Electronics",
        location: "Oakridge Academy — Science Block 204",
        coords: { lat: 28.6182, lng: 77.2141 },
        dateTime: hoursAgo(5),
        description: "Black scientific calculator left on the second row desk after Math period. Initials R.K. on back.",
        photo: "",
        contactSecret: "rohan.k@schoolmail.example (98xxx-xx210)",
        pinHash: defaultPinHash,
        status: "active",
        createdAt: hoursAgo(5),
        returnedAt: null,
        messages: []
      },
      {
        id: "sample-3",
        type: "found",
        name: "Bunch of 3 Brass Keys with Red Tag",
        category: "Keys",
        location: "Rosewood Colony — Main Park Gate",
        coords: { lat: 28.6119, lng: 77.2048 },
        dateTime: hoursAgo(9),
        description: "Two house keys and one mailbox key on a silver ring with a faded red plastic tag.",
        photo: "",
        contactSecret: "Flat A-102, Mrs. Nair",
        pinHash: defaultPinHash,
        status: "active",
        createdAt: hoursAgo(9),
        returnedAt: null,
        messages: []
      },
      {
        id: "sample-4",
        type: "lost",
        name: "Student ID Card (Grade 9B)",
        category: "ID/Cards",
        location: "Greenfield High — Cafeteria Counter",
        coords: { lat: 28.6152, lng: 77.2104 },
        dateTime: hoursAgo(14),
        description: "Laminated student ID card inside a clear plastic pouch with a navy blue lanyard.",
        photo: "",
        contactSecret: "Class Teacher 9B / 97xxx-xx445",
        pinHash: defaultPinHash,
        status: "active",
        createdAt: hoursAgo(14),
        returnedAt: null,
        messages: []
      },
      {
        id: "sample-5",
        type: "found",
        name: "Blue Spiral Physics Notebook & Geometry Box",
        category: "Books/Stationery",
        location: "Block C Lift Lobby — Rosewood Colony",
        coords: { lat: 28.6126, lng: 77.2063 },
        dateTime: hoursAgo(20),
        description: "Classmate blue spiral register and a metal Camlin geometry box left on the lobby bench.",
        photo: "",
        contactSecret: "Block C Security Desk / Flat C-301",
        pinHash: defaultPinHash,
        status: "active",
        createdAt: hoursAgo(20),
        returnedAt: null,
        messages: []
      }
    ];
  }

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        items = getSampleItems();
        saveItems();
        return;
      }
      const parsed = JSON.parse(raw);
      items = Array.isArray(parsed) ? parsed : getSampleItems();
    } catch (err) {
      items = getSampleItems();
    }
  }

  function saveItems() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      showToast("Storage limit reached. Try posting without a large photo.", "warning");
    }
  }

  // Lightweight stemmer + tokenizer for Smart Similarity Search
  function stemWord(w) {
    if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
    if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s")) return w.slice(0, -1);
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    return w;
  }

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOP_WORDS.has(w))
      .map(stemWord);
  }

  // Compute description + name + category similarity score (0..100%)
  function computeSimilarity(source, target) {
    const srcDescTokens = tokenize(source.description);
    const srcNameTokens = tokenize(source.name);
    const srcLocTokens = tokenize(source.location);
    const srcAll = new Set([...srcDescTokens, ...srcNameTokens, ...srcLocTokens]);

    const tgtDescTokens = tokenize(target.description);
    const tgtNameTokens = tokenize(target.name);
    const tgtLocTokens = tokenize(target.location);
    const tgtAll = new Set([...tgtDescTokens, ...tgtNameTokens, ...tgtLocTokens]);

    if (srcAll.size === 0 || tgtAll.size === 0) return { percent: 0, matchedWords: [] };

    const matchedWords = [];
    let weightedOverlap = 0;

    srcAll.forEach((tok) => {
      if (tgtAll.has(tok)) {
        matchedWords.push(tok);
        const inBothDesc = srcDescTokens.includes(tok) && tgtDescTokens.includes(tok);
        const inBothName = srcNameTokens.includes(tok) && tgtNameTokens.includes(tok);
        weightedOverlap += inBothName ? 2.2 : inBothDesc ? 1.8 : 1.1;
      } else {
        // Fuzzy prefix match (e.g., "calc" matching "calculator")
        for (const tTok of tgtAll) {
          if (tok.length >= 3 && tTok.length >= 3 && (tTok.startsWith(tok) || tok.startsWith(tTok))) {
            matchedWords.push(tTok);
            weightedOverlap += 1.0;
            break;
          }
        }
      }
    });

    const unionSize = new Set([...srcAll, ...tgtAll]).size;
    const sameCategory = source.category && target.category && source.category === target.category;
    const jaccard = weightedOverlap / Math.max(unionSize, 1);
    let percent = Math.round(Math.min(99, jaccard * 85 + (sameCategory ? 18 : 0)));

    if (matchedWords.length === 0 && !sameCategory) percent = 0;
    return { percent, matchedWords: Array.from(new Set(matchedWords)), sameCategory };
  }

  // Find opposite-status matches when posting (or any similar items when searching/exploring)
  function findSimilarItems(candidate, options = { oppositeOnly: true, minPercent: 22 }) {
    const targetType = candidate.type === "lost" ? "found" : "lost";
    const results = [];

    for (const existing of items) {
      if (existing.status !== "active") continue;
      if (candidate.id && existing.id === candidate.id) continue;
      if (options.oppositeOnly && candidate.type && existing.type !== targetType) continue;

      const sim = computeSimilarity(candidate, existing);
      if (sim.percent >= options.minPercent && (sim.matchedWords.length > 0 || (sim.sameCategory && candidate.name && candidate.name.length >= 3))) {
        results.push({
          item: existing,
          percent: sim.percent,
          matchedKeywords: sim.matchedWords,
          sameCategory: sim.sameCategory
        });
      }
    }

    results.sort((a, b) => b.percent - a.percent);
    return results.slice(0, 4);
  }

  // Smart Search recommendations from search bar text
  function getSearchRecommendations(query) {
    const q = query.trim();
    if (q.length < 3) return [];

    const pseudoItem = {
      name: q,
      description: q,
      location: q,
      category: categoryFilter !== "all" ? categoryFilter : ""
    };

    const scored = [];
    for (const existing of items) {
      if (existing.status !== "active") continue;
      const sim = computeSimilarity(pseudoItem, existing);
      if (sim.matchedWords.length > 0 || sim.percent >= 20) {
        scored.push({
          item: existing,
          percent: sim.percent,
          matchedKeywords: sim.matchedWords
        });
      }
    }

    scored.sort((a, b) => b.percent - a.percent);
    return scored.slice(0, 4);
  }

  function updateStats() {
    const activeItems = items.filter((it) => it.status === "active");
    const resolvedItems = items.filter((it) => it.status === "returned");

    statLost.textContent = activeItems.filter((it) => it.type === "lost").length;
    statFound.textContent = activeItems.filter((it) => it.type === "found").length;
    statResolved.textContent = resolvedItems.length;
    activeCount.textContent = activeItems.length;
    resolvedCount.textContent = resolvedItems.length;
  }

  function getFilteredItems() {
    const query = searchQuery.trim().toLowerCase();
    const qTokens = tokenize(query);

    return items.filter((it) => {
      if (activeBoard === "resolved") {
        if (it.status !== "returned") return false;
      } else {
        if (it.status !== "active") return false;
      }

      if (activeBoard !== "resolved" && statusFilter !== "all" && it.type !== statusFilter) {
        return false;
      }

      if (categoryFilter !== "all" && it.category !== categoryFilter) {
        return false;
      }

      if (query) {
        const haystack = `${it.name} ${it.description} ${it.location} ${it.category}`.toLowerCase();
        const directMatch = haystack.includes(query);
        const tokenMatch =
          qTokens.length > 0 &&
          qTokens.some((tok) => tokenize(haystack).some((hTok) => hTok.includes(tok) || tok.includes(hTok)));
        if (!directMatch && !tokenMatch) return false;
      }

      return true;
    });
  }

  function renderListings() {
    updateStats();

    const isMapView = activeBoard === "map";
    mapExplorerSection.classList.toggle("hidden", !isMapView);
    listingsSection.classList.toggle("hidden", isMapView);
    statusFilterGroup.classList.toggle("hidden", activeBoard === "resolved");

    if (isMapView) {
      initOrUpdateExplorerMap();
      return;
    }

    const filtered = getFilteredItems();

    if (filtered.length === 0) {
      listingsGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      if (activeBoard === "resolved") {
        emptyStateTitle.textContent = t("emptyResolvedTitle");
        emptyStateDesc.textContent = t("emptyResolvedDesc");
      } else {
        emptyStateTitle.textContent = t("emptyTitle");
        emptyStateDesc.textContent = t("emptyDesc");
      }
      return;
    }

    emptyState.classList.add("hidden");

    listingsGrid.innerHTML = filtered
      .map((item, idx) => {
        const isResolved = item.status === "returned";
        const badgeClass = isResolved
          ? "badge-returned"
          : item.type === "lost"
          ? "badge-lost"
          : "badge-found";
        const badgeLabel = isResolved
          ? `${t("cardReturned")} (${item.type === "lost" ? t("wasLost") : t("wasFound")})`
          : item.type === "lost"
          ? t("cardLost")
          : t("cardFound");

        const iconSvg = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.Other;
        const mediaHtml = item.photo
          ? `<img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.name)}" />`
          : `<div class="card-placeholder">${iconSvg}<span>${escapeHtml(tCat(item.category))}</span></div>`;

        const connectLabel = item.type === "lost" ? t("btnIFoundThis") : t("btnThisIsMine");
        const msgCount = Array.isArray(item.messages) ? item.messages.length : 0;
        const highlightClass = highlightedMatchIds.has(item.id) ? " is-highlighted" : "";
        const hasGps = item.coords && typeof item.coords.lat === "number" && typeof item.coords.lng === "number";

        const gpsChipHtml = hasGps
          ? `<button type="button" class="gps-chip-btn" data-action="view-map" data-id="${escapeHtml(item.id)}" title="${escapeHtml(item.coords.lat.toFixed(4) + ", " + item.coords.lng.toFixed(4))}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              ${escapeHtml(t("viewOnMap"))}
            </button>`
          : "";

        const actionsHtml = isResolved
          ? `
            <div class="resolved-note">
              ${escapeHtml(t("returnedOn"))} ${escapeHtml(formatDateTime(item.returnedAt))}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-action="messages" data-id="${escapeHtml(item.id)}">
              ${escapeHtml(t("btnMessages"))} (${msgCount})
            </button>
          `
          : `
            <button
              type="button"
              class="btn ${item.type === "lost" ? "btn-success-soft" : "btn-primary"}"
              data-action="connect"
              data-id="${escapeHtml(item.id)}"
            >
              ${escapeHtml(connectLabel)}
            </button>
            <div class="card-actions-secondary">
              <button type="button" class="btn btn-secondary btn-sm" data-action="return" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(t("btnMarkReturned"))}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="messages" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(t("btnMessages"))} (${msgCount})
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="similar" data-id="${escapeHtml(item.id)}">
                ${escapeHtml(t("findSimilar"))}
              </button>
            </div>
          `;

        return `
          <article class="item-card${highlightClass}" style="animation-delay:${Math.min(idx * 45, 270)}ms" data-item-id="${escapeHtml(item.id)}">
            <div class="card-media">
              ${mediaHtml}
              <div class="card-badges">
                <span class="status-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
                <span class="category-badge">${escapeHtml(tCat(item.category))}</span>
              </div>
            </div>

            <div class="card-body">
              <h3 class="card-title">${escapeHtml(item.name)}</h3>
              <p class="card-desc">${escapeHtml(item.description)}</p>

              <div class="card-meta">
                <div class="meta-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>${escapeHtml(item.location)}</span>
                </div>
                <div class="meta-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span>${escapeHtml(formatDateTime(item.dateTime))}</span>
                </div>
                <div class="card-chip-row">
                  <div class="privacy-tag">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    ${escapeHtml(t("contactProtected"))}
                  </div>
                  ${gpsChipHtml}
                </div>
              </div>
            </div>

            <div class="card-actions">
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function showRecommendationsBanner(heading, subtext, matches) {
    if (!matches.length) {
      smartMatchBanner.classList.add("hidden");
      highlightedMatchIds.clear();
      return;
    }

    highlightedMatchIds = new Set(matches.map((m) => m.item.id));
    smartMatchHeading.textContent = heading;
    smartMatchSubtext.textContent = subtext;

    smartMatchList.innerHTML = matches
      .map(({ item, percent, matchedKeywords }) => {
        const badgeText = item.type === "lost" ? t("cardLost") : t("cardFound");
        const connectText = item.type === "lost" ? t("btnIFoundThis") : t("btnThisIsMine");
        const keywordsNote = matchedKeywords.length ? matchedKeywords.slice(0, 4).join(", ") : tCat(item.category);

        return `
          <div class="match-mini-card">
            <div class="match-mini-top">
              <span class="status-badge ${item.type === "lost" ? "badge-lost" : "badge-found"}">${escapeHtml(badgeText)}</span>
              <span class="match-score-pill">${percent}% match</span>
            </div>
            <strong>${escapeHtml(item.name)}</strong>
            <span class="match-mini-meta">${escapeHtml(item.location)}</span>
            <span class="match-mini-meta"><em>${escapeHtml(keywordsNote)}</em></span>
            <button type="button" class="btn btn-sm btn-primary" data-match-connect="${escapeHtml(item.id)}">
              ${escapeHtml(connectText)}
            </button>
          </div>
        `;
      })
      .join("");

    smartMatchBanner.classList.remove("hidden");
  }

  function updateLiveMatchPreview() {
    const typeRadio = postItemForm.querySelector('input[name="itemType"]:checked');
    const type = typeRadio ? typeRadio.value : "lost";
    const name = itemNameInput.value.trim();
    const description = itemDescriptionInput.value.trim();
    const location = itemLocationInput.value.trim();
    const category = itemCategoryInput.value;

    if (name.length < 3 && description.length < 5) {
      liveMatchBox.classList.add("hidden");
      return;
    }

    const matches = findSimilarItems(
      { type, name, description, location, category },
      { oppositeOnly: true, minPercent: 22 }
    );
    if (!matches.length) {
      liveMatchBox.classList.add("hidden");
      return;
    }

    const oppositeLabel = type === "lost" ? t("cardFound") : t("cardLost");
    liveMatchLabel.textContent = `${t("smartRecHeading")} (${oppositeLabel}):`;
    liveMatchList.innerHTML = matches
      .map(
        ({ item, percent }) =>
          `<li><strong>${escapeHtml(item.name)}</strong> (${percent}%) — ${escapeHtml(item.location)}</li>`
      )
      .join("");
    liveMatchBox.classList.remove("hidden");
  }

  // ==================== MAP ENGINE (Road + Satellite View + Offline Fallback) ====================
  function createTileLayers(map) {
    const road = window.L.tileLayer(ROAD_TILE_URL, {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    });
    const sat = window.L.tileLayer(SAT_TILE_URL, {
      maxZoom: 19,
      attribution: "&copy; Esri World Imagery"
    });
    road.addTo(map);
    return { road, sat };
  }

  function switchMapLayer(targetName, layerMode) {
    const ctrl = mapControllers[targetName];
    if (!ctrl) return;
    ctrl.layer = layerMode;

    document.querySelectorAll(`.layer-btn[data-map-target="${targetName}"]`).forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layer === layerMode);
    });

    if (!window.L || !ctrl.map) {
      const containerId =
        targetName === "picker"
          ? "pickerMapCanvas"
          : targetName === "explorer"
          ? "explorerMapCanvas"
          : "viewerMapCanvas";
      const fallback = document.querySelector(`#${containerId} .fallback-map-box`);
      if (fallback) {
        fallback.classList.toggle("road", layerMode === "road");
        fallback.classList.toggle("satellite", layerMode === "satellite");
      }
      return;
    }

    if (layerMode === "satellite") {
      if (ctrl.map.hasLayer(ctrl.roadLayer)) ctrl.map.removeLayer(ctrl.roadLayer);
      if (!ctrl.map.hasLayer(ctrl.satLayer)) ctrl.satLayer.addTo(ctrl.map);
    } else {
      if (ctrl.map.hasLayer(ctrl.satLayer)) ctrl.map.removeLayer(ctrl.satLayer);
      if (!ctrl.map.hasLayer(ctrl.roadLayer)) ctrl.roadLayer.addTo(ctrl.map);
    }
  }

  function setPickedCoordinates(lat, lng, panMap = true) {
    pickedCoords = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
    pickedCoordsDisplay.textContent = `${pickedCoords.lat.toFixed(5)}, ${pickedCoords.lng.toFixed(5)}`;
    clearCoordsBtn.classList.remove("hidden");

    const ctrl = mapControllers.picker;
    if (window.L && ctrl.map) {
      if (!ctrl.marker) {
        ctrl.marker = window.L.marker([pickedCoords.lat, pickedCoords.lng], { draggable: true }).addTo(ctrl.map);
        ctrl.marker.on("dragend", () => {
          const pos = ctrl.marker.getLatLng();
          setPickedCoordinates(pos.lat, pos.lng, false);
        });
      } else {
        ctrl.marker.setLatLng([pickedCoords.lat, pickedCoords.lng]);
      }
      if (panMap) ctrl.map.setView([pickedCoords.lat, pickedCoords.lng], Math.max(ctrl.map.getZoom(), 16));
    }
  }

  function clearPickedCoordinates() {
    pickedCoords = null;
    pickedCoordsDisplay.textContent = t("noPinSet");
    clearCoordsBtn.classList.add("hidden");
    const ctrl = mapControllers.picker;
    if (window.L && ctrl.map && ctrl.marker) {
      ctrl.map.removeLayer(ctrl.marker);
      ctrl.marker = null;
    }
  }

  function renderOfflineFallbackMap(containerId, targetName, onClickCoords) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const mode = mapControllers[targetName].layer || "road";
    el.innerHTML = `
      <div class="fallback-map-box ${mode}">
        <div class="fallback-map-label">Offline Map Mode (${mode.toUpperCase()}) — Click to set GPS coordinates</div>
      </div>
    `;
    if (onClickCoords) {
      el.querySelector(".fallback-map-box").addEventListener("click", (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const lat = 28.615 + ((0.5 - (e.clientY - rect.top) / rect.height) * 0.02);
        const lng = 77.209 + (((e.clientX - rect.left) / rect.width - 0.5) * 0.02);
        onClickCoords(lat, lng);
      });
    }
  }

  function initPickerMap() {
    const ctrl = mapControllers.picker;
    if (!window.L) {
      renderOfflineFallbackMap("pickerMapCanvas", "picker", (lat, lng) => setPickedCoordinates(lat, lng));
      return;
    }

    if (!ctrl.map) {
      ctrl.map = window.L.map("pickerMapCanvas").setView([28.6145, 77.2092], 15);
      const layers = createTileLayers(ctrl.map);
      ctrl.roadLayer = layers.road;
      ctrl.satLayer = layers.sat;

      ctrl.map.on("click", (e) => {
        setPickedCoordinates(e.latlng.lat, e.latlng.lng, false);
      });
    }

    setTimeout(() => ctrl.map.invalidateSize(), 180);
  }

  function initOrUpdateExplorerMap() {
    const ctrl = mapControllers.explorer;
    if (!window.L) {
      renderOfflineFallbackMap("explorerMapCanvas", "explorer");
      return;
    }

    if (!ctrl.map) {
      ctrl.map = window.L.map("explorerMapCanvas").setView([28.6145, 77.2092], 15);
      const layers = createTileLayers(ctrl.map);
      ctrl.roadLayer = layers.road;
      ctrl.satLayer = layers.sat;
      ctrl.markersGroup = window.L.layerGroup().addTo(ctrl.map);
    }

    refreshExplorerMarkers();
    setTimeout(() => ctrl.map.invalidateSize(), 180);
  }

  function refreshExplorerMarkers() {
    const ctrl = mapControllers.explorer;
    if (!window.L || !ctrl.map || !ctrl.markersGroup) return;

    ctrl.markersGroup.clearLayers();
    const visible = getFilteredItems().filter((it) => it.coords && typeof it.coords.lat === "number");
    const bounds = [];

    visible.forEach((item) => {
      const color = item.type === "lost" ? "#ef4444" : "#10b981";
      const marker = window.L.circleMarker([item.coords.lat, item.coords.lng], {
        radius: 10,
        fillColor: color,
        color: "#ffffff",
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.92
      });

      const statusLabel = item.type === "lost" ? t("cardLost") : t("cardFound");
      const actionLabel = item.type === "lost" ? t("btnIFoundThis") : t("btnThisIsMine");

      marker.bindPopup(`
        <div class="map-popup">
          <span class="status-badge ${item.type === "lost" ? "badge-lost" : "badge-found"}">${escapeHtml(statusLabel)}</span>
          <strong>${escapeHtml(item.name)}</strong>
          <p>${escapeHtml(item.location)}<br/>${escapeHtml(item.description)}</p>
          <button type="button" class="btn btn-primary btn-sm" onclick="window.__lfOpenConnect('${escapeHtml(item.id)}')">
            ${escapeHtml(actionLabel)}
          </button>
        </div>
      `);

      marker.addTo(ctrl.markersGroup);
      bounds.push([item.coords.lat, item.coords.lng]);
    });

    if (bounds.length > 0) {
      ctrl.map.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
    }
  }

  function openMapViewerModal(itemId) {
    const item = items.find((it) => it.id === itemId);
    if (!item || !item.coords) return;

    viewerItemName.textContent = `${item.name} — ${item.location}`;
    viewerItemCoords.textContent = `GPS: ${item.coords.lat.toFixed(5)}, ${item.coords.lng.toFixed(5)}`;
    openModal(mapViewerModal);

    const ctrl = mapControllers.viewer;
    if (!window.L) {
      renderOfflineFallbackMap("viewerMapCanvas", "viewer");
      return;
    }

    if (!ctrl.map) {
      ctrl.map = window.L.map("viewerMapCanvas").setView([item.coords.lat, item.coords.lng], 17);
      const layers = createTileLayers(ctrl.map);
      ctrl.roadLayer = layers.road;
      ctrl.satLayer = layers.sat;
    }

    if (ctrl.marker) ctrl.map.removeLayer(ctrl.marker);
    ctrl.marker = window.L.marker([item.coords.lat, item.coords.lng]).addTo(ctrl.map);
    ctrl.marker.bindPopup(`<strong>${escapeHtml(item.name)}</strong><br/>${escapeHtml(item.location)}`).openPopup();

    setTimeout(() => {
      ctrl.map.invalidateSize();
      ctrl.map.setView([item.coords.lat, item.coords.lng], 17);
    }, 180);
  }

  // Expose popup handler cleanly for Leaflet popup HTML
  window.__lfOpenConnect = function (itemId) {
    openConnectModal(itemId);
  };

  // ==================== MODALS & ACTIONS ====================
  function openModal(modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.add("hidden");
    if (!document.querySelector(".modal-backdrop:not(.hidden)")) {
      document.body.style.overflow = "";
    }
  }

  function openPostModal() {
    postItemForm.reset();
    uploadedPhotoDataUrl = "";
    selectedPhotoName = "";
    selectedFileName.textContent = t("noFileChosen");
    photoPreviewWrap.classList.add("hidden");
    photoPreviewImg.src = "";
    postFormError.classList.add("hidden");
    liveMatchBox.classList.add("hidden");
    itemDateTimeInput.value = toLocalInputValue(new Date());
    clearPickedCoordinates();
    openModal(postModal);
    initPickerMap();
    itemNameInput.focus();
  }

  function openConnectModal(itemId) {
    const item = items.find((it) => it.id === itemId);
    if (!item) return;

    connectForm.reset();
    connectFormError.classList.add("hidden");
    connectItemId.value = item.id;
    connectItemSummary.innerHTML = `
      <strong>${escapeHtml(item.name)}</strong> (${escapeHtml(tCat(item.category))})<br />
      <span>${escapeHtml(item.location)} &bull; ${escapeHtml(formatDateTime(item.dateTime))}</span>
    `;
    openModal(connectModal);
    senderNameInput.focus();
  }

  function openPinModal(itemId, actionType) {
    const item = items.find((it) => it.id === itemId);
    if (!item) return;

    pinForm.reset();
    pinFormError.classList.add("hidden");
    pinItemId.value = item.id;
    pinActionType.value = actionType;
    unlockedMessagesSection.classList.add("hidden");
    pinSubmitRow.classList.remove("hidden");
    verifyPinInput.parentElement.classList.remove("hidden");

    if (actionType === "return") {
      pinModalTitle.textContent = t("pinTitleReturn");
      pinModalDesc.textContent = `"${item.name}"`;
      pinSubmitBtn.textContent = t("confirmReturnBtn");
    } else {
      pinModalTitle.textContent = t("pinTitleMessages");
      pinModalDesc.textContent = `"${item.name}"`;
      pinSubmitBtn.textContent = t("unlockMsgBtn");
    }

    openModal(pinModal);
    verifyPinInput.focus();
  }

  function handlePhotoUpload(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "warning");
      itemPhotoInput.value = "";
      return;
    }
    selectedPhotoName = file.name;
    selectedFileName.textContent = file.name;

    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const maxSide = 640;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        uploadedPhotoDataUrl = canvas.toDataURL("image/jpeg", 0.78);
        photoPreviewImg.src = uploadedPhotoDataUrl;
        photoPreviewWrap.classList.remove("hidden");
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // ==================== EVENT LISTENERS ====================
  themeToggleBtn.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  languageSelect.addEventListener("change", () => {
    currentLang = languageSelect.value;
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {}
    applyTranslations();
  });

  helpBtn.addEventListener("click", () => openModal(helpModal));
  openPostModalBtn.addEventListener("click", openPostModal);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalEl = document.getElementById(btn.getAttribute("data-close-modal"));
      if (modalEl) closeModal(modalEl);
    });
  });

  [postModal, connectModal, pinModal, mapViewerModal, helpModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [postModal, connectModal, pinModal, mapViewerModal, helpModal].forEach((modal) => {
        if (!modal.classList.contains("hidden")) closeModal(modal);
      });
    }
  });

  // Navigation Tabs
  navPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeBoard = pill.dataset.board;
      navPills.forEach((p) => {
        const isCurrent = p === pill;
        p.classList.toggle("active", isCurrent);
        p.setAttribute("aria-selected", String(isCurrent));
      });
      renderListings();
    });
  });

  statusChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      statusFilter = chip.dataset.status;
      statusChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderListings();
    });
  });

  categorySelect.addEventListener("change", () => {
    categoryFilter = categorySelect.value;
    renderListings();
  });

  // Smart Search + Live Description Similarity Recommendations
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    if (searchQuery.trim().length >= 3) {
      const recs = getSearchRecommendations(searchQuery);
      if (recs.length > 0) {
        showRecommendationsBanner(
          t("smartRecHeading"),
          `${t("smartRecSub")} "${searchQuery.trim()}"`,
          recs
        );
      } else {
        smartMatchBanner.classList.add("hidden");
        highlightedMatchIds.clear();
      }
    } else {
      smartMatchBanner.classList.add("hidden");
      highlightedMatchIds.clear();
    }
    renderListings();
  });

  // Road / Satellite toggle buttons
  document.querySelectorAll(".layer-btn[data-map-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchMapLayer(btn.dataset.mapTarget, btn.dataset.layer);
    });
  });

  // Geolocation "Use My GPS"
  useMyGpsBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by this browser.", "warning");
      return;
    }
    useMyGpsBtn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        useMyGpsBtn.disabled = false;
        setPickedCoordinates(pos.coords.latitude, pos.coords.longitude, true);
        showToast("Centered map on your current GPS location!", "success");
      },
      () => {
        useMyGpsBtn.disabled = false;
        showToast("Could not get GPS permission. Click on the map to pin manually.", "warning");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });

  // Search school / address on map via Nominatim
  async function searchPlaceOnMap() {
    const query = gpsSearchInput.value.trim();
    if (!query) return;
    gpsSearchBtn.disabled = true;
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);
        setPickedCoordinates(lat, lng, true);
        if (!itemLocationInput.value.trim()) {
          itemLocationInput.value = data[0].display_name.split(",").slice(0, 2).join(", ");
        }
      } else {
        showToast("Place not found. Try a broader school/city name or click the map directly.", "warning");
      }
    } catch (err) {
      showToast("Place search unavailable offline. Click directly on the map to pin.", "warning");
    } finally {
      gpsSearchBtn.disabled = false;
    }
  }

  gpsSearchBtn.addEventListener("click", searchPlaceOnMap);
  gpsSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchPlaceOnMap();
    }
  });
  clearCoordsBtn.addEventListener("click", clearPickedCoordinates);

  itemPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handlePhotoUpload(file);
  });

  removePhotoBtn.addEventListener("click", () => {
    uploadedPhotoDataUrl = "";
    selectedPhotoName = "";
    selectedFileName.textContent = t("noFileChosen");
    itemPhotoInput.value = "";
    photoPreviewImg.src = "";
    photoPreviewWrap.classList.add("hidden");
  });

  [itemNameInput, itemDescriptionInput, itemLocationInput, itemCategoryInput].forEach((el) => {
    el.addEventListener("input", updateLiveMatchPreview);
    el.addEventListener("change", updateLiveMatchPreview);
  });
  postItemForm.querySelectorAll('input[name="itemType"]').forEach((radio) => {
    radio.addEventListener("change", updateLiveMatchPreview);
  });

  // Submit Post Item
  postItemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    postFormError.classList.add("hidden");

    const type = postItemForm.querySelector('input[name="itemType"]:checked').value;
    const name = itemNameInput.value.trim();
    const category = itemCategoryInput.value;
    const location = itemLocationInput.value.trim();
    const dateTime = itemDateTimeInput.value;
    const description = itemDescriptionInput.value.trim();
    const contactSecret = contactSecretInput.value.trim();
    const pin = itemPinInput.value.trim();

    if (!name || !location || !dateTime || !description || !contactSecret) {
      postFormError.textContent = "Please fill in all required fields.";
      postFormError.classList.remove("hidden");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      postFormError.textContent = "Please enter a valid 4-digit numeric PIN.";
      postFormError.classList.remove("hidden");
      itemPinInput.focus();
      return;
    }

    const newItem = {
      id: "item-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      type,
      name,
      category,
      location,
      coords: pickedCoords ? { ...pickedCoords } : null,
      dateTime,
      description,
      photo: uploadedPhotoDataUrl,
      contactSecret,
      pinHash: hashPin(pin),
      status: "active",
      createdAt: new Date().toISOString(),
      returnedAt: null,
      messages: []
    };

    const matches = findSimilarItems(newItem, { oppositeOnly: true, minPercent: 22 });

    items.unshift(newItem);
    saveItems();

    activeBoard = "active";
    statusFilter = "all";
    categoryFilter = "all";
    searchQuery = "";
    categorySelect.value = "all";
    searchInput.value = "";
    navPills.forEach((p) => {
      const isAct = p.dataset.board === "active";
      p.classList.toggle("active", isAct);
      p.setAttribute("aria-selected", String(isAct));
    });
    statusChips.forEach((c) => c.classList.toggle("active", c.dataset.status === "all"));

    closeModal(postModal);
    showRecommendationsBanner(t("smartMatchPostHeading"), t("smartMatchPostSub"), matches);
    renderListings();

    if (matches.length > 0) {
      showToast(`Posted! Found ${matches.length} similar match(es) highlighted above.`, "success");
    } else {
      showToast("Item posted to the board! Your contact info remains private.", "success");
    }
  });

  // Card action delegation
  listingsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === "connect") openConnectModal(id);
    else if (action === "return") openPinModal(id, "return");
    else if (action === "messages") openPinModal(id, "messages");
    else if (action === "view-map") openMapViewerModal(id);
    else if (action === "similar") {
      const target = items.find((it) => it.id === id);
      if (!target) return;
      const sims = findSimilarItems(target, { oppositeOnly: false, minPercent: 18 });
      if (sims.length > 0) {
        showRecommendationsBanner(
          t("smartRecHeading"),
          `${t("smartRecSub")} "${target.name}"`,
          sims
        );
        renderListings();
        smartMatchBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        showToast("No closely similar active listings found yet.", "default");
      }
    }
  });

  smartMatchList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-match-connect]");
    if (!btn) return;
    openConnectModal(btn.dataset.matchConnect);
  });

  dismissSmartMatchBtn.addEventListener("click", () => {
    smartMatchBanner.classList.add("hidden");
    highlightedMatchIds.clear();
    renderListings();
  });

  // Safe Connect submission
  connectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    connectFormError.classList.add("hidden");

    const id = connectItemId.value;
    const senderName = senderNameInput.value.trim();
    const senderContact = senderContactInput.value.trim();
    const message = senderMessageInput.value.trim();

    if (!senderName || !senderContact || !message) {
      connectFormError.textContent = "Please enter your name, contact info, and a message.";
      connectFormError.classList.remove("hidden");
      return;
    }

    const item = items.find((it) => it.id === id);
    if (!item) return;

    if (!Array.isArray(item.messages)) item.messages = [];
    item.messages.unshift({
      id: "msg-" + Date.now(),
      senderName,
      senderContact,
      message,
      sentAt: new Date().toISOString()
    });

    saveItems();
    closeModal(connectModal);
    renderListings();
    showToast("Message sent safely! Only the poster can unlock and read it with their PIN.", "success");
  });

  // PIN Verification submission
  pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    pinFormError.classList.add("hidden");

    const id = pinItemId.value;
    const action = pinActionType.value;
    const enteredPin = verifyPinInput.value.trim();

    if (!/^\d{4}$/.test(enteredPin)) {
      pinFormError.textContent = "Please enter a 4-digit numeric PIN.";
      pinFormError.classList.remove("hidden");
      return;
    }

    const item = items.find((it) => it.id === id);
    if (!item) return;

    if (hashPin(enteredPin) !== item.pinHash) {
      pinFormError.textContent = "Incorrect 4-digit PIN. Please try again.";
      pinFormError.classList.remove("hidden");
      verifyPinInput.select();
      return;
    }

    if (action === "return") {
      item.status = "returned";
      item.returnedAt = new Date().toISOString();
      highlightedMatchIds.delete(item.id);
      saveItems();
      closeModal(pinModal);
      renderListings();
      showToast(`"${item.name}" marked as returned and moved to Resolved.`, "success");
    } else {
      pinSubmitRow.classList.add("hidden");
      verifyPinInput.parentElement.classList.add("hidden");
      pinModalDesc.textContent = `"${item.name}"`;

      posterSecretReveal.innerHTML = `<strong>${escapeHtml(t("yourSecretLabel"))}</strong> ${escapeHtml(item.contactSecret)}`;

      const msgs = Array.isArray(item.messages) ? item.messages : [];
      if (msgs.length === 0) {
        messagesList.innerHTML = `<p class="pin-desc">${escapeHtml(t("noMessagesYet"))}</p>`;
      } else {
        messagesList.innerHTML = msgs
          .map(
            (m) => `
            <div class="message-card">
              <div class="message-card-head">
                <strong>${escapeHtml(m.senderName)}</strong>
                <span>${escapeHtml(formatDateTime(m.sentAt))}</span>
              </div>
              <div class="message-card-contact">${escapeHtml(m.senderContact)}</div>
              <div>${escapeHtml(m.message)}</div>
            </div>
          `
          )
          .join("");
      }
      unlockedMessagesSection.classList.remove("hidden");
    }
  });

  resetDemoBtn.addEventListener("click", () => {
    items = getSampleItems();
    highlightedMatchIds.clear();
    smartMatchBanner.classList.add("hidden");
    saveItems();
    renderListings();
    showToast("Sample items restored (Sample PIN: 1234).", "default");
  });

  // Boot
  loadItems();
  initTheme();
  initLanguages();
})();
