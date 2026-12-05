(function () {
  "use strict";

  const STORAGE_KEY = "colony_lost_found_v1";

  // Stop words ignored by Smart Match keyword scoring
  const STOP_WORDS = new Set([
    "the", "and", "for", "with", "near", "from", "left", "lost", "found",
    "item", "this", "that", "has", "have", "was", "were", "are", "into",
    "inside", "outside", "small", "big", "one", "two", "block", "room"
  ]);

  // Category SVG placeholder icons (never breaks offline)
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
  let activeBoard = "active"; // 'active' | 'resolved'
  let statusFilter = "all"; // 'all' | 'lost' | 'found'
  let categoryFilter = "all";
  let searchQuery = "";
  let uploadedPhotoDataUrl = "";
  let highlightedMatchIds = new Set();

  // DOM Elements
  const listingsGrid = document.getElementById("listingsGrid");
  const emptyState = document.getElementById("emptyState");
  const emptyStateTitle = document.getElementById("emptyStateTitle");
  const emptyStateDesc = document.getElementById("emptyStateDesc");

  const statLost = document.getElementById("statLost");
  const statFound = document.getElementById("statFound");
  const statResolved = document.getElementById("statResolved");
  const activeCount = document.getElementById("activeCount");
  const resolvedCount = document.getElementById("resolvedCount");

  const boardTabs = document.querySelectorAll(".board-tab");
  const statusFilterGroup = document.getElementById("statusFilterGroup");
  const statusChips = document.querySelectorAll(".filter-chip");
  const categorySelect = document.getElementById("categoryFilter");
  const searchInput = document.getElementById("searchInput");

  // Smart match banner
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
  const contactSecretInput = document.getElementById("contactSecret");
  const itemPinInput = document.getElementById("itemPin");
  const postFormError = document.getElementById("postFormError");
  const liveMatchBox = document.getElementById("liveMatchBox");
  const liveMatchLabel = document.getElementById("liveMatchLabel");
  const liveMatchList = document.getElementById("liveMatchList");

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

  // Lightweight deterministic hash so PIN works offline & on file:// without crypto.subtle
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
    if (!isoString) return "Unknown time";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return date.toLocaleString(undefined, {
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
        location: "School Basketball Court Bench",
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
        location: "Science Block Room 204",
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
        location: "Colony Park Main Gate",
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
        location: "School Cafeteria Counter",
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
        location: "Block C Lift Lobby",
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
      if (Array.isArray(parsed)) {
        items = parsed;
      } else {
        items = getSampleItems();
        saveItems();
      }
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

  function showToast(message, variant = "default") {
    const toast = document.createElement("div");
    toast.className = "toast" + (variant !== "default" ? ` toast-${variant}` : "");
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  // Tokenize text for Smart Match
  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  }

  // Find opposite-status active items matching keywords or category
  function findSmartMatches(candidate) {
    const targetType = candidate.type === "lost" ? "found" : "lost";
    const candidateTokens = new Set([
      ...tokenize(candidate.name),
      ...tokenize(candidate.description),
      ...tokenize(candidate.location)
    ]);

    const scored = [];
    for (const existing of items) {
      if (existing.status !== "active" || existing.type !== targetType) continue;
      if (candidate.id && existing.id === candidate.id) continue;

      const existingTokens = new Set([
        ...tokenize(existing.name),
        ...tokenize(existing.description),
        ...tokenize(existing.location)
      ]);

      const overlap = [];
      candidateTokens.forEach((tok) => {
        if (existingTokens.has(tok)) overlap.push(tok);
      });

      const sameCategory = existing.category === candidate.category;
      const score = overlap.length * 2 + (sameCategory ? 1 : 0);

      // Show match if at least one meaningful keyword matches OR (same category and item has a name)
      if (overlap.length > 0 || (sameCategory && candidate.name.trim().length >= 3)) {
        scored.push({
          item: existing,
          score,
          matchedKeywords: overlap,
          sameCategory
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4);
  }

  function updateStats() {
    const activeItems = items.filter((it) => it.status === "active");
    const resolvedItems = items.filter((it) => it.status === "returned");

    const lostActive = activeItems.filter((it) => it.type === "lost").length;
    const foundActive = activeItems.filter((it) => it.type === "found").length;

    statLost.textContent = lostActive;
    statFound.textContent = foundActive;
    statResolved.textContent = resolvedItems.length;
    activeCount.textContent = activeItems.length;
    resolvedCount.textContent = resolvedItems.length;
  }

  function getFilteredItems() {
    const query = searchQuery.trim().toLowerCase();

    return items.filter((it) => {
      if (activeBoard === "active" && it.status !== "active") return false;
      if (activeBoard === "resolved" && it.status !== "returned") return false;

      if (activeBoard === "active" && statusFilter !== "all" && it.type !== statusFilter) {
        return false;
      }

      if (categoryFilter !== "all" && it.category !== categoryFilter) {
        return false;
      }

      if (query) {
        const haystack = `${it.name} ${it.description} ${it.location} ${it.category}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  function renderListings() {
    updateStats();
    const filtered = getFilteredItems();

    // Hide status chips when viewing Resolved tab since all shown items are returned
    statusFilterGroup.classList.toggle("hidden", activeBoard === "resolved");

    if (filtered.length === 0) {
      listingsGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      if (activeBoard === "resolved") {
        emptyStateTitle.textContent = "No resolved items yet";
        emptyStateDesc.textContent = "When items are marked as returned, they will appear here.";
      } else {
        emptyStateTitle.textContent = "No matching items found";
        emptyStateDesc.textContent = "Try adjusting your filters or search keywords, or post a new item.";
      }
      return;
    }

    emptyState.classList.add("hidden");

    listingsGrid.innerHTML = filtered
      .map((item) => {
        const isResolved = item.status === "returned";
        const badgeClass = isResolved
          ? "badge-returned"
          : item.type === "lost"
          ? "badge-lost"
          : "badge-found";
        const badgeLabel = isResolved
          ? `Returned (${item.type === "lost" ? "Was Lost" : "Was Found"})`
          : item.type === "lost"
          ? "Lost"
          : "Found";

        const iconSvg = CATEGORY_ICONS[item.category] || CATEGORY_ICONS.Other;
        const mediaHtml = item.photo
          ? `<img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.name)}" />`
          : `<div class="card-placeholder">${iconSvg}<span>${escapeHtml(item.category)}</span></div>`;

        const connectLabel = item.type === "lost" ? "I Found This" : "This is Mine";
        const msgCount = Array.isArray(item.messages) ? item.messages.length : 0;
        const highlightClass = highlightedMatchIds.has(item.id) ? " is-highlighted" : "";

        const actionsHtml = isResolved
          ? `
            <div class="resolved-note">
              Returned on ${escapeHtml(formatDateTime(item.returnedAt))}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-action="messages" data-id="${escapeHtml(item.id)}">
              View Messages (${msgCount})
            </button>
          `
          : `
            <button
              type="button"
              class="btn ${item.type === "lost" ? "btn-success-soft" : "btn-primary"}"
              data-action="connect"
              data-id="${escapeHtml(item.id)}"
              title="This is Mine / I Found This"
            >
              ${connectLabel}
            </button>
            <div class="card-actions-secondary">
              <button type="button" class="btn btn-secondary btn-sm" data-action="return" data-id="${escapeHtml(item.id)}">
                Mark as Returned
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="messages" data-id="${escapeHtml(item.id)}">
                Messages (${msgCount})
              </button>
            </div>
          `;

        return `
          <article class="item-card${highlightClass}" data-item-id="${escapeHtml(item.id)}">
            <div class="card-media">
              ${mediaHtml}
              <div class="card-badges">
                <span class="status-badge ${badgeClass}">${badgeLabel}</span>
                <span class="category-badge">${escapeHtml(item.category)}</span>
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
                <div class="privacy-tag" title="Poster contact info is hidden for privacy">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  Contact Protected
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

  function showSmartMatchBanner(postedItem, matches) {
    if (!matches.length) {
      smartMatchBanner.classList.add("hidden");
      highlightedMatchIds.clear();
      return;
    }

    highlightedMatchIds = new Set(matches.map((m) => m.item.id));
    const oppositeLabel = postedItem.type === "lost" ? "Found" : "Lost";

    smartMatchHeading.textContent = `${matches.length} Potential ${oppositeLabel} Match${matches.length > 1 ? "es" : ""} Found!`;
    smartMatchSubtext.textContent = `Based on "${postedItem.name}" (${postedItem.category}), these existing ${oppositeLabel.toLowerCase()} listings might be a match:`;

    smartMatchList.innerHTML = matches
      .map(({ item, matchedKeywords }) => {
        const reason = matchedKeywords.length
          ? `Matched keywords: ${matchedKeywords.join(", ")}`
          : `Same category: ${item.category}`;

        return `
          <div class="match-mini-card">
            <div class="match-mini-top">
              <span class="status-badge ${item.type === "lost" ? "badge-lost" : "badge-found"}">${item.type.toUpperCase()}</span>
              <span class="match-mini-meta">${escapeHtml(formatDateTime(item.dateTime))}</span>
            </div>
            <strong>${escapeHtml(item.name)}</strong>
            <span class="match-mini-meta">${escapeHtml(item.location)} &bull; ${escapeHtml(reason)}</span>
            <button type="button" class="btn btn-sm btn-primary" data-match-connect="${escapeHtml(item.id)}">
              ${item.type === "lost" ? "I Found This" : "This is Mine"}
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

    if (name.length < 3 && description.length < 4) {
      liveMatchBox.classList.add("hidden");
      return;
    }

    const matches = findSmartMatches({ type, name, description, location, category });
    if (!matches.length) {
      liveMatchBox.classList.add("hidden");
      return;
    }

    const oppositeLabel = type === "lost" ? "Found" : "Lost";
    liveMatchLabel.textContent = `Similar ${oppositeLabel} items already on the board:`;
    liveMatchList.innerHTML = matches
      .map(({ item }) => `<li><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.location)} (${escapeHtml(item.category)})</li>`)
      .join("");
    liveMatchBox.classList.remove("hidden");
  }

  // Modal helpers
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
    photoPreviewWrap.classList.add("hidden");
    photoPreviewImg.src = "";
    postFormError.classList.add("hidden");
    liveMatchBox.classList.add("hidden");
    itemDateTimeInput.value = toLocalInputValue(new Date());
    openModal(postModal);
    itemNameInput.focus();
  }

  function openConnectModal(itemId) {
    const item = items.find((it) => it.id === itemId);
    if (!item) return;

    connectForm.reset();
    connectFormError.classList.add("hidden");
    connectItemId.value = item.id;
    connectItemSummary.innerHTML = `
      <strong>${escapeHtml(item.name)}</strong> (${escapeHtml(item.category)})<br />
      <span>${item.type === "lost" ? "Lost" : "Found"} near ${escapeHtml(item.location)} &bull; ${escapeHtml(formatDateTime(item.dateTime))}</span>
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
      pinModalTitle.textContent = "Mark Item as Returned";
      pinModalDesc.textContent = `Enter the 4-digit PIN set when posting "${item.name}" to move it to the Resolved tab.`;
      pinSubmitBtn.textContent = "Confirm Returned";
    } else {
      pinModalTitle.textContent = "View Private Messages";
      pinModalDesc.textContent = `Enter the 4-digit poster PIN for "${item.name}" to read incoming safe-connect messages.`;
      pinSubmitBtn.textContent = "Unlock Messages";
    }

    openModal(pinModal);
    verifyPinInput.focus();
  }

  // Compress uploaded photo so localStorage stays lightweight
  function handlePhotoUpload(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "warning");
      itemPhotoInput.value = "";
      return;
    }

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
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        uploadedPhotoDataUrl = canvas.toDataURL("image/jpeg", 0.78);
        photoPreviewImg.src = uploadedPhotoDataUrl;
        photoPreviewWrap.classList.remove("hidden");
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Event Listeners
  openPostModalBtn.addEventListener("click", openPostModal);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalEl = document.getElementById(btn.getAttribute("data-close-modal"));
      if (modalEl) closeModal(modalEl);
    });
  });

  [postModal, connectModal, pinModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [postModal, connectModal, pinModal].forEach((modal) => {
        if (!modal.classList.contains("hidden")) closeModal(modal);
      });
    }
  });

  boardTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeBoard = tab.dataset.board;
      boardTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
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

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderListings();
  });

  itemPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handlePhotoUpload(file);
  });

  removePhotoBtn.addEventListener("click", () => {
    uploadedPhotoDataUrl = "";
    itemPhotoInput.value = "";
    photoPreviewImg.src = "";
    photoPreviewWrap.classList.add("hidden");
  });

  // Live smart match updates while filling post form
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
      postFormError.textContent = "Please enter a valid 4-digit numeric PIN (e.g., 4821).";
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

    const matches = findSmartMatches(newItem);

    items.unshift(newItem);
    saveItems();

    // Switch back to Active Board so user immediately sees their post & matches
    activeBoard = "active";
    statusFilter = "all";
    categoryFilter = "all";
    searchQuery = "";
    categorySelect.value = "all";
    searchInput.value = "";
    boardTabs.forEach((t) => {
      const isActive = t.dataset.board === "active";
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    statusChips.forEach((c) => c.classList.toggle("active", c.dataset.status === "all"));

    closeModal(postModal);
    showSmartMatchBanner(newItem, matches);
    renderListings();

    if (matches.length > 0) {
      showToast(`Posted! Found ${matches.length} potential match(es) highlighted above.`, "success");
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
  });

  // Smart Match quick connect button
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

  // Submit Safe Connect message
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
    showToast("Notification sent safely! Only the poster can unlock and read it with their PIN.", "success");
  });

  // Submit PIN verification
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
      // Reveal poster's private contactSecret & incoming messages
      pinSubmitRow.classList.add("hidden");
      verifyPinInput.parentElement.classList.add("hidden");
      pinModalDesc.textContent = `Unlocked private inbox for "${item.name}".`;

      posterSecretReveal.innerHTML = `<strong>Your Private Contact Secret:</strong> ${escapeHtml(item.contactSecret)}`;

      const msgs = Array.isArray(item.messages) ? item.messages : [];
      if (msgs.length === 0) {
        messagesList.innerHTML = `<p class="pin-desc">No messages received yet for this listing.</p>`;
      } else {
        messagesList.innerHTML = msgs
          .map(
            (m) => `
            <div class="message-card">
              <div class="message-card-head">
                <strong>${escapeHtml(m.senderName)}</strong>
                <span>${escapeHtml(formatDateTime(m.sentAt))}</span>
              </div>
              <div class="message-card-contact">Contact: ${escapeHtml(m.senderContact)}</div>
              <div>${escapeHtml(m.message)}</div>
            </div>
          `
          )
          .join("");
      }
      unlockedMessagesSection.classList.remove("hidden");
    }
  });

  // Reset demo data
  resetDemoBtn.addEventListener("click", () => {
    items = getSampleItems();
    highlightedMatchIds.clear();
    smartMatchBanner.classList.add("hidden");
    saveItems();
    renderListings();
    showToast("Sample school & colony items restored (Sample PIN: 1234).", "default");
  });

  // Initialize
  loadItems();
  renderListings();
})();
