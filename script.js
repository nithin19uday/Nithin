// =========================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// =========================================================

const MY_NAME = "Nithin Kumar";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and passionate about riding bikes.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://linkedin.com/in/yourusername";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

const HOBBIES = [
  "🏏 Cricket",
  "🏍️ Bike Riding",
  "🏸 Badminton",
  "🤖 Robotics & Tinkering",
  "🎵 Music",
  "🎬 Watching Movies"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// =========================================================
// === DO NOT EDIT BELOW THIS LINE (UNLESS EXPLORING!) ===
// =========================================================

// 1. Apply custom colors to CSS variables
const root = document.documentElement;
root.style.setProperty("--accent", THEME_COLOR);
root.style.setProperty("--bg", BACKGROUND_COLOR);
root.style.setProperty("--card", CARD_COLOR);

// 2. Fill in personal details & links
document.title = `${MY_NAME} | Portfolio`;
document.getElementById("nav-name").textContent = MY_NAME;
document.getElementById("hero-branch").textContent = MY_BRANCH;
document.getElementById("hero-name").textContent = MY_NAME;
document.getElementById("hero-bio").textContent = MY_BIO;
document.getElementById("footer-name").textContent = MY_NAME;
document.getElementById("footer-year").textContent = new Date().getFullYear();

document.getElementById("github-link").href = GITHUB_URL;
document.getElementById("linkedin-link").href = LINKEDIN_URL;

// 3. Render Skills pills
const skillsContainer = document.getElementById("skills-list");
SKILLS.forEach((skill) => {
  const pill = document.createElement("span");
  pill.className = "skill-pill";
  pill.textContent = skill.trim();
  skillsContainer.appendChild(pill);
});

// 4. Render Projects cards (splits "Title | Description")
const projectsContainer = document.getElementById("projects-list");
PROJECTS.forEach((projectText) => {
  const parts = projectText.split("|");
  const title = (parts[0] || "Untitled Project").trim();
  const description = (parts[1] || "Project description coming soon.").trim();

  const card = document.createElement("article");
  card.className = "project-card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  card.appendChild(heading);
  card.appendChild(paragraph);
  projectsContainer.appendChild(card);
});

// 5. Render Hobbies & handle adding new ones
const hobbiesContainer = document.getElementById("hobbies-list");
const hobbyInput = document.getElementById("hobby-input");
const addHobbyBtn = document.getElementById("add-hobby-btn");

function createHobbyCard(rawText) {
  const cleanText = rawText.trim();
  if (!cleanText) return;

  // Separate leading emoji from label if present, otherwise use a default sparkle icon
  const firstSpaceIndex = cleanText.indexOf(" ");
  let icon = "✨";
  let label = cleanText;

  if (firstSpaceIndex > 0) {
    const possibleEmoji = cleanText.slice(0, firstSpaceIndex);
    // Check if the first token contains non-ASCII characters (like an emoji)
    if (/[^\x00-\x7F]/.test(possibleEmoji)) {
      icon = possibleEmoji;
      label = cleanText.slice(firstSpaceIndex + 1).trim();
    }
  }

  const card = document.createElement("div");
  card.className = "hobby-card";

  const iconSpan = document.createElement("span");
  iconSpan.className = "hobby-icon";
  iconSpan.textContent = icon;

  const textSpan = document.createElement("span");
  textSpan.textContent = label;

  card.appendChild(iconSpan);
  card.appendChild(textSpan);
  hobbiesContainer.appendChild(card);
}

// Render initial hobbies from the list
HOBBIES.forEach(createHobbyCard);

// Add new hobby on button click or Enter key
function handleAddHobby() {
  if (!hobbyInput.value.trim()) return;
  createHobbyCard(hobbyInput.value);
  hobbyInput.value = "";
  hobbyInput.focus();
}

addHobbyBtn.addEventListener("click", handleAddHobby);
hobbyInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleAddHobby();
  }
});