const TMDB_KEY = "3fe6280c9d5ea809f27f9471a43c7588";
const FILM_ID = 693134; // Dune: Part Two

const questions = [
    // --- warm-up ---
    {
        q: "What is the name of the desert planet?",
        a: ["Caladan", "Giedi Prime", "Kaitain", "Arrakis"],
        correct: 3
    },
    {
        q: "What valuable substance is harvested on Arrakis?",
        a: ["Water", "Iron", "Spice", "Silk"],
        correct: 2
    },
    {
        q: "Which Great House rules Arrakis before the Atreides arrive?",
        a: ["House Harkonnen", "House Corrino", "House Richese", "The Spacing Guild"],
        correct: 0
    },
    {
        q: "Who becomes Paul's closest companion and romantic partner among the Fremen?",
        a: ["Irulan", "Chani", "Harah", "Margot Fenring"],
        correct: 1
    },

    // --- fan ---
    {
        q: "What do the Fremen use to summon a sandworm?",
        a: ["A horn", "A spice fire", "A crysknife strike on the sand", "A thumper"],
        correct: 3
    },
    {
        q: "What name does Paul Atreides adopt among the Fremen?",
        a: ["Lisan al-Gaib", "Shai-Hulud", "Muad'Dib", "Feyd-Rautha"],
        correct: 2
    },
    {
        q: "What is the gom jabbar test designed to determine?",
        a: [
            "Whether a person has been poisoned by spice",
            "Whether a person is fit to rule a Great House",
            "Whether a person can survive in the desert",
            "Whether a person can master their animal instincts by enduring pain"
        ],
        correct: 3
    },
    {
        q: "What makes Giedi Prime, the Harkonnen homeworld, visually distinctive in Dune: Part Two?",
        a: [
            "Endless oceans and floating cities",
            "A black sun that bathes the world in monochrome light",
            "Red skies and an artificial atmosphere",
            "Permanent snow and ice"
        ],
        correct: 1
    },
    {
        q: "Which of these is NOT a Fremen practice or belief?",
        a: [
            "Worshipping the Emperor as their prophesied savior",
            "Reclaiming water from the dead",
            "Riding sandworms across the desert",
            "Wearing stillsuits to conserve bodily moisture"
        ],
        correct: 0
    },

    // --- worthy ---
    {
        q: "What happens when Jessica drinks the Water of Life?",
        a: [
            "She gains the ability to control sandworms",
            "She loses her Bene Gesserit abilities",
            "She becomes a Fremen Reverend Mother",
            "She becomes immune to the spice"
        ],
        correct: 2
    },
    {
        q: "What is the meaning of Usul, the Fremen name given to Paul?",
        a: [
            "The voice from the outer world",
            "The one who rides the storm",
            "The base of the pillar",
            "The desert's chosen one"
        ],
        correct: 2
    },
    {
        q: "What is the significance of the desert mouse, Muad'Dib, in Fremen culture?",
        a: [
            "It is believed to be the physical form of Shai-Hulud",
            "It represents survival and adaptation in the harsh desert",
            "It signals the arrival of the Emperor",
            "It is sacred because it produces spice"
        ],
        correct: 1
    },
    {
        q: "Why does Paul drink the Water of Life despite it being deadly to men?",
        a: [
            "To unlock his full prescient abilities and see the future clearly",
            "To prove that he is immune to all poisons",
            "To become the leader of the Bene Gesserit",
            "To gain direct control over the sandworms"
        ],
        correct: 0
    },
    {
        q: "What does Paul demand from the Emperor at the climax of Dune: Part Two?",
        a: [
            "The surrender of Arrakis to the Fremen",
            "The Emperor's throne and the hand of Princess Irulan in marriage",
            "The dissolution of the Bene Gesserit",
            "The return of Caladan to House Atreides"
        ],
        correct: 1
    }
];

//tmdb
async function loadFilm() {
  if (!TMDB_KEY) {
    console.warn("TMDB key not set");
    return;
  }

  try {
    const r = await fetch(
      `https://api.themoviedb.org/3/movie/${FILM_ID}?api_key=${TMDB_KEY}`
    );
    if (!r.ok) throw new Error(`TMDB responded with status ${r.status}`);

    const d = await r.json();
    document.getElementById("rating").textContent   = d.vote_average.toFixed(1) + " / 10";
    document.getElementById("released").textContent = d.release_date;
    document.getElementById("runtime").textContent  = d.runtime + " min";

    if (d.poster_path) {
      document.getElementById("poster").innerHTML =
        `<img src="https://image.tmdb.org/t/p/w500${d.poster_path}" alt="Dune: Part Two poster">`;
    }
  } catch (e) {
    console.warn("loadFilm failed:", e);
  }
}
loadFilm();

//quiz
const box = document.getElementById("quiz");
let i = 0, score = 0;
let current = [];  

//shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let j = a.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}

function show() {
  if (i >= questions.length) return finish();
  const q = questions[i];

  // tag each option with whether it's correct, then shuffle
  current = shuffle(q.a.map((text, idx) => ({ text, isCorrect: idx === q.correct })));

  box.innerHTML = `
    <p class="q-num">Question ${i + 1} / ${questions.length}</p>
    <p class="q-text">${q.q}</p>
    <ul class="opts">
      ${current.map((o, n) => `<li><button data-n="${n}">${o.text}</button></li>`).join("")}
    </ul>`;
  box.querySelectorAll("button").forEach(b => b.onclick = () => pick(+b.dataset.n));
}

function pick(n) {
  const btns = box.querySelectorAll("button");
  btns.forEach((b, idx) => {
    b.disabled = true;
    if (current[idx].isCorrect) b.classList.add("right");
    else if (idx === n) b.classList.add("wrong");
  });
  if (current[n].isCorrect) score++;
  setTimeout(() => { i++; show(); }, 900);
}

// reminder: add better finishing text later
function finish() {
  let verdict = "You are water-fat. Back to Caladan with you.";
  if (score === questions.length) verdict ="Lisan al-Gaib! You see the Golden Path clearly. Protect us!!";
  else if (score >=10) verdict = "You walk like a Fremen. Shai-Hulud respects you";
  else if (score >=5) verdict = "A promising off-worlder, though the desert still tests you. You need to larp better";
  box.innerHTML = `
    <p class="result">You scored ${score} / ${questions.length}.<br><span style="font-size:1rem; color:#c9a97a;">${verdict}</span></p>
    <button onclick="restart()">Try again</button>`;
}

function restart() { i = 0; score = 0; show(); }
show();

// bgm
const bgm = document.getElementById("bgm");
const bgmBtn = document.getElementById("bgm-toggle");
let userPaused = false;
bgm.volume = 0.4;

function updateBgmUI() {
  const isPlaying = !bgm.paused;
  bgmBtn.textContent = isPlaying ? "♪ Music: on" : "♪ Music: off";
  bgmBtn.setAttribute("aria-pressed", String(isPlaying));
}

async function tryPlay() {
  if (userPaused || !bgm.paused) return;
  try {
    await bgm.play();
    updateBgmUI();
    removeUnlockListeners();
  } catch {
    updateBgmUI();
  }
}

function removeUnlockListeners() {
  document.removeEventListener("pointerdown", unlockOnFirstGesture);
  document.removeEventListener("keydown", unlockOnFirstGesture);
  window.removeEventListener("scroll",  unlockOnScroll)

}

function unlockOnFirstGesture(e) {
  if (e.target === bgmBtn) return;
  tryPlay();
}
function unlockOnScroll() {
  if (window.scrollY > 5) {
    tryPlay();
  }
}

// 1. Attempt immediate autoplay on load
tryPlay();

document.addEventListener("pointerdown", unlockOnFirstGesture);
document.addEventListener("keydown", unlockOnFirstGesture);
window.addEventListener("scroll",  unlockOnScroll)

// 3. Toggle button lets the user pause or resume anytime
bgmBtn.addEventListener("click", async () => {
  if (bgm.paused) {
    userPaused = false;
    await tryPlay();
  } else {
    userPaused = true;
    bgm.pause();
    removeUnlockListeners();
    updateBgmUI();
  }
});