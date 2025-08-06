const alphabetData = [
  { letter: "A", word: "Apple", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=100" },
  { letter: "B", word: "Ball", image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=100" },
  { letter: "C", word: "Cat", image: "https://i.ibb.co/SXMKYHZV/IMG-20250806-WA0003.jpg" },
  { letter: "D", word: "Dog", image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=100" },
  { letter: "E", word: "Elephant", image: "https://i.ibb.co/WvV7Fc6K/IMG-20250806-WA0004.jpg" },
  { letter: "F", word: "Fish", image: "https://i.ibb.co/4gMg4F4X/IMG-20250806-WA0005.jpg" },
  { letter: "G", word: "Grapes", image: "https://i.ibb.co/XZ9cyg5P/IMG-20250806-WA0006.jpg" },
  { letter: "H", word: "Hat", image: "https://i.ibb.co/pGWwHgT/IMG-20250806-WA0007.jpg" },
  { letter: "I", word: "Ice cream", image: "https://i.ibb.co/j9crfmk1/IMG-20250806-WA0008.jpg" },
  { letter: "J", word: "Jug", image: "https://i.ibb.co/8LZj9MtS/IMG-20250806-WA0025.jpg" },
  { letter: "K", word: "Kite", image: "https://i.ibb.co/4ZZ45Rxk/IMG-20250806-WA0024.jpg" },
  { letter: "L", word: "Lion", image: "https://i.ibb.co/vxskjmKN/IMG-20250806-WA0023.jpg" },
  { letter: "M", word: "Monkey", image: "https://i.ibb.co/gMFHBwp6/IMG-20250806-WA0009.jpg" },
  { letter: "N", word: "Nest", image: "https://i.ibb.co/dwLD1CDK/IMG-20250806-WA0022.jpg" },
  { letter: "O", word: "Orange", image: "https://i.ibb.co/Yqn8LDY/IMG-20250806-WA0021.jpg" },
  { letter: "P", word: "Parrot", image: "https://i.ibb.co/SwRj9Qf8/IMG-20250806-WA0020.jpg" },
  { letter: "Q", word: "Queen", image: "https://i.ibb.co/JwVWvDFj/IMG-20250806-WA0019.jpg" },
  { letter: "R", word: "Rabbit", image: "https://i.ibb.co/NdsKMLRq/IMG-20250806-WA0018.jpg" },
  { letter: "S", word: "Sun", image: "https://i.ibb.co/PGrPMr2x/IMG-20250806-WA0017.jpg" },
  { letter: "T", word: "Tiger", image: "https://i.ibb.co/nNscxny1/IMG-20250806-WA0016.jpg" },
  { letter: "U", word: "Umbrella", image: "https://i.ibb.co/zHhrcGGV/IMG-20250806-WA0015.jpg" },
  { letter: "V", word: "Van", image: "https://i.ibb.co/0b2BJVk/IMG-20250806-WA0014.jpg" },
  { letter: "W", word: "Watch", image: "https://i.ibb.co/8L1GpqXq/IMG-20250806-WA0013.jpg" },
  { letter: "X", word: "Xylophone", image: "https://i.ibb.co/Q3Q85D3k/IMG-20250806-WA0012.jpg" },
  { letter: "Y", word: "Yacht", image: "https://i.ibb.co/cctyrWcd/IMG-20250806-WA0011.jpg" },
  { letter: "Z", word: "Zebra", image: "https://i.ibb.co/dCxbmKh/IMG-20250806-WA0010.jpg" }
];

let indianVoice = null;
let isInitialized = false;

function speak(text) {
  // If already speaking, cancel and retry after short delay
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    setTimeout(() => speak(text), 50);
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.7;
  if (indianVoice) {
    utterance.voice = indianVoice;
  } else {
    utterance.lang = "en-IN";
  }
  window.speechSynthesis.speak(utterance);
}

function initializeGrid() {
  if (isInitialized) return;
  isInitialized = true;

  const grid = document.getElementById("alphabetGrid");
  alphabetData.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="letter">${item.letter}</div>
      <div class="word">${item.word}</div>
      <div class="image"><img src="${item.image}" alt="${item.word}"></div>
    `;
    card.addEventListener("click", () => speak(`${item.letter} for ${item.word}`));
    card.addEventListener("mouseenter", () => speak(`${item.letter} for ${item.word}`));
    grid.appendChild(card);
  });
}

function loadVoices() {
  const voices = window.speechSynthesis.getVoices();
  indianVoice = voices.find(voice =>
    voice.lang === "en-IN" ||
    voice.name.includes("India") ||
    voice.name.includes("Google UK English Female")
  );
  initializeGrid(); // only create grid once voice is ready
}

// Try loading voices immediately
loadVoices();

// Fallback: if not ready, wait for voice loading
window.speechSynthesis.onvoiceschanged = loadVoices;
