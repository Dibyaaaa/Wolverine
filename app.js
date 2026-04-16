const byId = (id) => document.getElementById(id);

const vibeTags = [
  { word: "coffee", tag: "Cozy + grounded" },
  { word: "hike", tag: "Adventurous + active" },
  { word: "museum", tag: "Curious + thoughtful" },
  { word: "party", tag: "Social + energetic" },
  { word: "book", tag: "Reflective + calm" },
];

const dateIdeas = {
  cozy: {
    low: {
      sunny: "Picnic + card game challenge in a park.",
      rainy: "Home chef date: cook one recipe together.",
      cold: "Hot chocolate walk + bookstore browse.",
    },
    mid: {
      sunny: "Rooftop brunch and a mini photo walk.",
      rainy: "Board game café and dessert flight.",
      cold: "Candle-lit jazz café meetup.",
    },
    high: {
      sunny: "Private picnic setup with handwritten prompts.",
      rainy: "Chef's table with a story-sharing deck.",
      cold: "Boutique spa evening and late-night tea.",
    },
  },
  adventurous: {
    low: {
      sunny: "Sunrise hike + surprise playlist swap.",
      rainy: "Indoor climbing and smoothie challenge.",
      cold: "Arcade quest: winner picks the next date.",
    },
    mid: {
      sunny: "Kayak + food truck tour.",
      rainy: "Escape room plus noodle bar.",
      cold: "Indoor adventure park double challenge.",
    },
    high: {
      sunny: "Helicopter city loop + sunset dinner.",
      rainy: "Private dance class and tasting menu.",
      cold: "Weekend cabin with stargazing plan.",
    },
  },
  creative: {
    low: {
      sunny: "Street photography bingo challenge.",
      rainy: "DIY paint date with a shared playlist.",
      cold: "Poetry swap in a cozy café.",
    },
    mid: {
      sunny: "Open-air sketch date + gelato.",
      rainy: "Pottery workshop duet.",
      cold: "Vinyl hunt and listening lounge.",
    },
    high: {
      sunny: "Private mural session with an artist.",
      rainy: "Recorded mini-podcast date experience.",
      cold: "Culinary art class with chef mentor.",
    },
  },
};

byId("analyzeStory").addEventListener("click", () => {
  const text = byId("storyInput").value.toLowerCase();
  const hits = vibeTags.filter((entry) => text.includes(entry.word));
  byId("storyResult").textContent = hits.length
    ? `Your Match DNA: ${hits.map((h) => h.tag).join(" • ")}`
    : "Your Match DNA: Balanced explorer. Add more personal details for sharper matches.";
});

byId("runRadar").addEventListener("click", () => {
  const axes = ["Values", "Humor", "Lifestyle Pace", "Communication"];
  const bars = axes
    .map((axis) => {
      const score = Math.floor(Math.random() * 31) + 70;
      return `<div class="bar"><small>${axis}: ${score}%</small><div style="width:${score}%"></div></div>`;
    })
    .join("");
  byId("radarBars").innerHTML = bars;
});

byId("generateDate").addEventListener("click", () => {
  const mood = byId("mood").value;
  const budget = byId("budget").value;
  const weather = byId("weather").value;
  byId("dateResult").textContent = dateIdeas[mood][budget][weather];
});

byId("scoreMessage").addEventListener("click", () => {
  const message = byId("messageInput").value.trim();
  if (!message) {
    byId("messageResult").textContent = "Write a message first.";
    return;
  }

  const warm = /hi|hey|hello|smile|love|glad/i.test(message) ? 85 : 65;
  const curious = /\?|what|how|why|recommend|tell me/i.test(message) ? 90 : 60;
  const respectful = /please|thanks|thank you|would you/i.test(message)
    ? 92
    : 72;

  byId(
    "messageResult"
  ).textContent = `Green Flag Forecast → Warmth: ${warm}%, Curiosity: ${curious}%, Respect: ${respectful}%`;
});

byId("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.classList.toggle("light");
  byId("themeToggle").textContent = root.classList.contains("light")
    ? "☀️"
    : "🌙";
});
