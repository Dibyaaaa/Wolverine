const byId = (id) => document.getElementById(id);

const state = {
  completedActions: 0,
};

const vibeTags = [
  { word: "coffee", tag: "Grounded and calm" },
  { word: "hike", tag: "Adventurous and energetic" },
  { word: "museum", tag: "Curious and thoughtful" },
  { word: "party", tag: "Social and outgoing" },
  { word: "book", tag: "Reflective and intentional" },
  { word: "music", tag: "Expressive and emotionally open" },
];

const dateIdeas = {
  cozy: {
    low: {
      sunny: "Park picnic + conversation card prompts.",
      rainy: "Cook the same recipe together over video or at home.",
      cold: "Hot chocolate walk followed by a bookstore stop.",
    },
    mid: {
      sunny: "Rooftop brunch and a short photo walk.",
      rainy: "Board game café and dessert tasting.",
      cold: "Jazz lounge meetup with warm drinks.",
    },
    high: {
      sunny: "Private picnic setup with custom playlist.",
      rainy: "Chef's table plus values conversation deck.",
      cold: "Spa evening and late-night tea lounge.",
    },
  },
  adventurous: {
    low: {
      sunny: "Sunrise hike and playlist exchange.",
      rainy: "Indoor climbing + smoothie challenge.",
      cold: "Arcade competition; winner chooses next date.",
    },
    mid: {
      sunny: "Kayak session and local food tour.",
      rainy: "Escape room + ramen dinner.",
      cold: "Indoor adventure park challenge.",
    },
    high: {
      sunny: "Scenic helicopter loop + sunset dinner.",
      rainy: "Private dance class + tasting menu.",
      cold: "Weekend cabin with guided stargazing.",
    },
  },
  creative: {
    low: {
      sunny: "Street-photo bingo with coffee debrief.",
      rainy: "DIY paint session with shared playlist.",
      cold: "Poetry exchange in a cozy café.",
    },
    mid: {
      sunny: "Open-air sketch date + gelato.",
      rainy: "Pottery class duet.",
      cold: "Vinyl hunt and listening lounge.",
    },
    high: {
      sunny: "Private mural class with local artist.",
      rainy: "Mini-podcast recording experience.",
      cold: "Chef-led culinary art workshop.",
    },
  },
};

function markActionComplete() {
  state.completedActions += 1;
  const percent = Math.min(100, 20 + state.completedActions * 20);
  byId("progressFill").style.width = `${percent}%`;

  if (percent >= 60) {
    byId("profileStatus").textContent =
      "Great progress — your profile now attracts higher-quality match suggestions.";
  }
}

byId("analyzeStory").addEventListener("click", () => {
  const text = byId("storyInput").value.toLowerCase().trim();
  if (!text) {
    byId("storyResult").textContent = "Please write a short weekend snapshot first.";
    return;
  }

  const hits = vibeTags.filter((entry) => text.includes(entry.word));
  byId("storyResult").textContent = hits.length
    ? `Profile vibe: ${hits.map((h) => h.tag).join(" • ")}`
    : "Profile vibe: Balanced and versatile. Add specific interests for sharper matching.";

  markActionComplete();
});

byId("runRadar").addEventListener("click", () => {
  const axes = ["Values", "Humor", "Lifestyle pace", "Communication"];
  const bars = axes
    .map((axis) => {
      const score = Math.floor(Math.random() * 31) + 70;
      return `<div class="bar"><small>${axis}: ${score}%</small><div style="width:${score}%"></div></div>`;
    })
    .join("");

  byId("radarBars").innerHTML = bars;
  markActionComplete();
});

byId("generateDate").addEventListener("click", () => {
  const mood = byId("mood").value;
  const budget = byId("budget").value;
  const weather = byId("weather").value;
  byId("dateResult").textContent = dateIdeas[mood][budget][weather];
  markActionComplete();
});

byId("scoreMessage").addEventListener("click", () => {
  const message = byId("messageInput").value.trim();
  if (!message) {
    byId("messageResult").textContent = "Write a message first so we can review tone.";
    return;
  }

  const warm = /hi|hey|hello|smile|love|glad/i.test(message) ? 86 : 66;
  const curious = /\?|what|how|why|recommend|tell me/i.test(message) ? 91 : 62;
  const respectful = /please|thanks|thank you|would you|appreciate/i.test(message)
    ? 93
    : 74;

  byId(
    "messageResult"
  ).textContent = `Message quality → Warmth: ${warm}%, Curiosity: ${curious}%, Respect: ${respectful}%`;

  markActionComplete();
});

byId("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.classList.toggle("dark");
  byId("themeToggle").textContent = root.classList.contains("dark")
    ? "☀️ Toggle theme"
    : "🌙 Toggle theme";
});
