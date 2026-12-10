const TMDB_KEY = 1101;
const FILM_ID = XXX;

const questions = [
    {
        q:"What is the name of the desert planet?",
        a:["Caladan", "Arrakis", "Geidi Prime", "Kaitain"],
        correct: 1
    },
    {
        q: "What is harvested on Arrakis?",
        a:["water", "spice", "iron", "silk"],
        correct: 1
    },
    {
        q:"Who rules Arrakis before the Atreides arrive?",
        a: ["The fremen", "House Harkonnen", "The Bene Gesserit", "The Guild"],
        correct: 1
    }
];

// tmdb data 
async function loadFilm(){
  if (TMDB_KEY === "xyz") return;
  try{
    const r = await fetch(`https://api.themoviedb.org/3/movie/${FILM_ID}?api_key=${TMDB_KEY}`);
    const d = await r.json();
    document.getElementById("rating").textContent   = d.vote_average + " / 10";
    document.getElementById("released").textContent = d.release_date;
    document.getElementById("runtime").textContent  = d.runtime + " min";
    if (d.poster_path){
      document.getElementById("poster").innerHTML =
        `<img src="https://image.tmdb.org/t/p/w500${d.poster_path}" alt="">`;
    }
  }catch(e){ console.warn(e); }
}
loadFilm();

// quiz
const box = document.getElementById("quiz");
let i = 0, score=0;


function show(){
  if (i >= questions.length) return finish();
  const q = questions[i];
  box.innerHTML = `
    <p class="q-num">Question ${i+1} / ${questions.length}</p>
    <p class="q-text">${q.q}</p>
    <ul class="opts">
      ${q.a.map((t,n)=>`<li><button data-n="${n}">${t}</button></li>`).join("")}
    </ul>`;
  box.querySelectorAll("button").forEach(b => b.onclick = () => pick(+b.dataset.n));
}

function pick(n) {
    const q = questions[i];
    const btns = box.querySelectorAll("button");
    btns.forEach((b,idx)=> {
        b.disabled = true;
        if (idx === q.correct) b.classList.add("right");
        else if (idx === n) b.classList.add("qrong");
    });
    if (n === q.correct) score++;
    setTimeout(() => { i++; show();}, 900);
}


// reminder to add some better texts for finishing  , lets do css for now
function finish(){
  box.innerHTML = `
    <p class="result">You scored ${score} / ${questions.length}.</p>
    <button onclick="restart()">Try again</button>`;
}

function restart(){i = 0; score = 0; show();}
show();