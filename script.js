const dailyItems = {
  goal: [
    "Spend five minutes tidying one small spot.",
    "Step outside for a few minutes.",
    "Learn one new thing.",
    "Take a short break from your screen.",
    "Make something just for fun.",
    "Write down one thing you got done today.",
    "Tell someone one thing you appreciate about them."
  ],

  encouragement: [
    "A tiny start is still a start.",
    "You can take things one step at a time.",
    "Progress can be quiet.",
    "You’re allowed to learn as you go.",
    "You don’t have to do everything at once.",
    "A break can be part of making progress.",
    "You can try again later."
  ],

  joke: [
    "Why did the duck bring a pencil? To draw its own conclusions!",
    "What time do ducks wake up? At the quack of dawn!",
    "What do ducks put in their soup? Quackers!",
    "Why did the duck bring a notebook? To jot down its quackulations!",
    "Why did the duck sit by the computer? It wanted to surf the web!",
    "What’s a duck’s favorite snack? Cheese and quackers!",
    "Why was the duck such a good detective? It always quacked the case!"
  ],

  question: [
    "What’s a small thing that made you smile recently?",
    "What’s something you’d like to learn?",
    "What song puts you in a good mood?",
    "If you invented a holiday, what would it celebrate?",
    "Which animal would make the funniest neighbor?",
    "What food could you happily eat again?",
    "If you could visit any place for a day, where would you go?"
  ]
};

const timezoneSelect = document.getElementById("timezone");
const themeSelect = document.getElementById("theme");
const countdownDisplay = document.getElementById("countdown");
const modal = document.getElementById("settings-modal");
const openSettingsButton = document.getElementById("open-settings");
const closeSettingsButton = document.getElementById("close-settings");

timezoneSelect.value = localStorage.getItem("quackTimezone") || "local";
themeSelect.value = localStorage.getItem("quackTheme") || "light";
document.body.classList.toggle("dark", themeSelect.value === "dark");

function openSettings() {
  modal.hidden = false;
  document.body.classList.add("modal-open");
  closeSettingsButton.focus();
}

function closeSettings() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  openSettingsButton.focus();
}

openSettingsButton.addEventListener("click", openSettings);
closeSettingsButton.addEventListener("click", closeSettings);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeSettings();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeSettings();
  }
});

function getTimezone() {
  if (timezoneSelect.value === "local") {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  return timezoneSelect.value;
}

function getDateKey(timestamp, timezone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(timestamp));

  const values = {};
  for (const part of parts) {
    values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

function makeRandomGenerator(seed) {
  return function () {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function getTodaysRandomItem(items, category, dateKey) {
  let seed = 0;

  for (const character of `${dateKey}-${category}`) {
    seed = (seed * 31 + character.charCodeAt(0)) % 4294967296;
  }

  const random = makeRandomGenerator(seed);
  return items[Math.floor(random() * items.length)];
}

function updateDailyItems() {
  const dateKey = getDateKey(Date.now(), getTimezone());

  document.getElementById("goal").textContent =
    getTodaysRandomItem(dailyItems.goal, "goal", dateKey);

  document.getElementById("encouragement").textContent =
    getTodaysRandomItem(dailyItems.encouragement, "encouragement", dateKey);

  document.getElementById("joke").textContent =
    getTodaysRandomItem(dailyItems.joke, "joke", dateKey);

  document.getElementById("question").textContent =
    getTodaysRandomItem(dailyItems.question, "question", dateKey);
}

function findNextMidnight(timezone) {
  const now = Date.now();
  const todayKey = getDateKey(now, timezone);

  let low = now;
  let high = now + 48 * 60 * 60 * 1000;

  while (getDateKey(high, timezone) === todayKey) {
    high += 24 * 60 * 60 * 1000;
  }

  while (high - low > 1000) {
    const middle = Math.floor((low + high) / 2);

    if (getDateKey(middle, timezone) === todayKey) {
      low = middle;
    } else {
      high = middle;
    }
  }

  return high;
}

function updateCountdown() {
  const remaining = Math.max(
    0,
    findNextMidnight(getTimezone()) - Date.now()
  );

  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  countdownDisplay.textContent = `${hours}h ${minutes}m ${seconds}s`;
}

timezoneSelect.addEventListener("change", () => {
  localStorage.setItem("quackTimezone", timezoneSelect.value);
  updateDailyItems();
  updateCountdown();
});

themeSelect.addEventListener("change", () => {
  localStorage.setItem("quackTheme", themeSelect.value);
  document.body.classList.toggle("dark", themeSelect.value === "dark");
});

updateDailyItems();
updateCountdown();

setInterval(() => {
  updateDailyItems();
  updateCountdown();
}, 1000);
