const form = document.querySelector("#cardForm");
const workspace = document.querySelector("#workspace");
const toName = document.querySelector("#toName");
const fromName = document.querySelector("#fromName");
const message = document.querySelector("#message");
const note = document.querySelector("#note");
const accentColor = document.querySelector("#accentColor");
const card = document.querySelector("#card");
const cardTo = document.querySelector("#cardTo");
const cardFrom = document.querySelector("#cardFrom");
const cardMessage = document.querySelector("#cardMessage");
const cardNote = document.querySelector("#cardNote");
const cardKicker = document.querySelector("#cardKicker");
const floatingLayer = document.querySelector("#floatingLayer");
const copyBtn = document.querySelector("#copyBtn");
const shareBtn = document.querySelector("#shareBtn");
const randomizeBtn = document.querySelector("#randomizeBtn");
const openCardBtn = document.querySelector("#openCardBtn");
const statusText = document.querySelector("#status");

const defaults = {
  to: "My Favorite Person",
  from: "From your always-person",
  message: "You make ordinary days feel warm, funny, and beautifully worth remembering.",
  note: "Open this whenever you need a smile.",
  mood: "love",
  animation: "hearts",
  accent: "#ff5f8f"
};

const presets = [
  {
    to: "My Best Friend",
    from: "Your biggest fan",
    message: "Thank you for every laugh, every honest talk, and every tiny moment that feels brighter because you are there.",
    note: "A little proof that you are loved.",
    mood: "friendship",
    animation: "sparkles",
    accent: "#00a7a5"
  },
  {
    to: "My Love",
    from: "Forever yours",
    message: "You are my calm place, my happy thought, and the reason my heart keeps choosing the same beautiful answer.",
    note: "Tap open whenever you miss me.",
    mood: "love",
    animation: "hearts",
    accent: "#ff477e"
  },
  {
    to: "Dear You",
    from: "Someone grateful",
    message: "You have a rare way of making people feel seen. I hope this little card gives some of that warmth back.",
    note: "Saved for a soft day.",
    mood: "soft",
    animation: "balloons",
    accent: "#7b6cff"
  }
];

const animationSymbols = {
  hearts: ["\u2665", "\u2661", "\u2764"],
  sparkles: ["\u2726", "\u2727", "\u22c6"],
  balloons: ["\u25cf", "\u25cb", "\u25cc"]
};

function getSelected(name) {
  return form.querySelector(`input[name="${name}"]:checked`).value;
}

function setSelected(name, value) {
  const input = form.querySelector(`input[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
}

function getCardData() {
  return {
    to: toName.value.trim() || defaults.to,
    from: fromName.value.trim() || defaults.from,
    message: message.value.trim() || defaults.message,
    note: note.value.trim() || defaults.note,
    mood: getSelected("mood"),
    animation: getSelected("animation"),
    accent: accentColor.value || defaults.accent
  };
}

function encodeCard(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeCard(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const raw = params.get("card");
  if (!raw) return null;

  try {
    const normalized = raw.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

function applyData(data) {
  toName.value = data.to ?? defaults.to;
  fromName.value = data.from ?? defaults.from;
  message.value = data.message ?? defaults.message;
  note.value = data.note ?? defaults.note;
  accentColor.value = data.accent ?? defaults.accent;
  setSelected("mood", data.mood ?? defaults.mood);
  setSelected("animation", data.animation ?? defaults.animation);
  updatePreview();
}

function setReceiverView(isReceiver) {
  document.body.classList.toggle("receiver-view", isReceiver);
  workspace.setAttribute("aria-label", isReceiver ? "Animated card" : "Card designer");
  document.title = isReceiver ? "A Card Made For You" : "Animated Love & Friendship Card Maker";
}

function createShareUrl() {
  const url = new URL(window.location.href);
  url.hash = `card=${encodeCard(getCardData())}`;
  return url.toString();
}

function updatePreview() {
  const data = getCardData();
  cardTo.textContent = data.to;
  cardFrom.textContent = data.from;
  cardMessage.textContent = data.message;
  cardNote.textContent = data.note;
  cardKicker.textContent = data.mood === "friendship" ? "cheers to" : data.mood === "soft" ? "a note for" : "for";
  card.className = `card mood-${data.mood}`;
  card.style.setProperty("--accent", data.accent);
  renderFloating(data.animation, data.accent);
}

function renderFloating(animation, accent) {
  const symbols = animationSymbols[animation] ?? animationSymbols.hearts;
  floatingLayer.innerHTML = "";

  for (let index = 0; index < 24; index += 1) {
    const item = document.createElement("span");
    const symbol = symbols[index % symbols.length];
    const hueColor = index % 3 === 0 ? accent : index % 3 === 1 ? "#ffbf47" : "#00a7a5";
    item.className = "float-item";
    item.textContent = symbol;
    item.style.setProperty("--x", `${5 + Math.random() * 90}%`);
    item.style.setProperty("--size", `${18 + Math.random() * 24}px`);
    item.style.setProperty("--duration", `${7 + Math.random() * 6}s`);
    item.style.setProperty("--delay", `${Math.random() * -10}s`);
    item.style.setProperty("--drift", `${-60 + Math.random() * 120}px`);
    item.style.setProperty("--color", hueColor);
    floatingLayer.appendChild(item);
  }
}

function replayCard() {
  const content = card.querySelector(".card__content");
  content.style.animation = "none";
  window.requestAnimationFrame(() => {
    content.style.animation = "";
  });
}

async function copyShareLink() {
  const shareUrl = createShareUrl();
  window.history.replaceState(null, "", shareUrl);

  try {
    await navigator.clipboard.writeText(shareUrl);
    statusText.textContent = "Share link copied.";
  } catch {
    statusText.textContent = "Your browser blocked copying. Select the address bar and copy the link.";
  }
}

async function shareCard() {
  const shareUrl = createShareUrl();
  window.history.replaceState(null, "", shareUrl);

  if (navigator.share) {
    await navigator.share({
      title: "A card made for you",
      text: "Open this animated card.",
      url: shareUrl
    });
    statusText.textContent = "Ready to send.";
    return;
  }

  await copyShareLink();
}

function randomizeCard() {
  const preset = presets[Math.floor(Math.random() * presets.length)];
  applyData(preset);
  statusText.textContent = "New card idea loaded.";
}

form.addEventListener("input", () => {
  statusText.textContent = "";
  updatePreview();
});

form.addEventListener("change", () => {
  statusText.textContent = "";
  updatePreview();
});

copyBtn.addEventListener("click", copyShareLink);
shareBtn.addEventListener("click", () => {
  shareCard().catch(() => {
    statusText.textContent = "Sharing was canceled.";
  });
});
randomizeBtn.addEventListener("click", randomizeCard);
openCardBtn.addEventListener("click", replayCard);

const sharedData = decodeCard(window.location.hash);
setReceiverView(Boolean(sharedData));
applyData({ ...defaults, ...(sharedData ?? {}) });
