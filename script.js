const PASSWORD = "qualearesenha";
const startDate = new Date("2026-04-25T00:00:00");

const scenes = [
  {
    chapter:"Capítulo 0",
    title:"Toda história tem um começo.",
    text:"A nossa começou em uma quadra de basquete.",
    art:"quadra",
    badge:"O começo"
  },
  {
    chapter:"Capítulo 1 — A Quadra",
    title:"Ela não sabia. Ele também não.",
    text:"Ela achava que ele pegava qualquer uma. Ele nem estava procurando relacionamento. Mas alguma coisa ali começou a mudar.",
    art:"quadra",
    badge:"Missão: provar que ela estava errada"
  },
  {
    chapter:"Capítulo 2 — A Conversa",
    title:"A noite em que tudo ficou diferente.",
    text:"Quando eu sentei do lado dela, abracei ela e a gente ficou conversando a noite inteira, eu percebi que algumas conversas não são só conversas.",
    art:"casa",
    badge:"Conversa que muda tudo"
  },
  {
    chapter:"Capítulo 3 — O Primeiro Beijo",
    title:"Foi ali que eu tive certeza.",
    text:"Quando ela me deu o primeiro beijo, não tinha mais dúvida. Agora não tinha mais volta.",
    art:"beijo",
    badge:"Agora não tinha mais volta"
  },
  {
    chapter:"Capítulo 4 — Pedido de Namoro",
    title:"25/04/2026",
    text:"O dia mais feliz da nossa história. O dia em que tudo ganhou um nome.",
    art:"pedido",
    badge:"Ela disse sim"
  },
  {
    chapter:"Capítulo 5 — Coisas que amo em você",
    title:"Não são só os grandes momentos.",
    text:"É seu jeito de falar, sua risada, suas brisas, seus pulinhos, os tapas quando fica brava e a vontade que você tem de me deixar orgulhoso.",
    art:"musica",
    badge:"Rainha dos pulinhos"
  },
  {
    chapter:"Capítulo 6 — O que você não enxerga",
    title:"Você é mais do que imagina.",
    text:"Você é muito mais bonita do que acredita, mais capaz do que pensa e tem um potencial enorme para fazer as coisas.",
    art:"final",
    badge:"Potencial infinito"
  },
  {
    chapter:"Capítulo 7 — Tribunal Oficial do Casal",
    title:"As provas são incontestáveis.",
    text:"Mais ciumento: Luiz. Mais teimoso: Luiz. Mais dramático: Luiz. Mais piadas ruins: Luiz. Que cara.",
    art:"quadra",
    badge:"Que cara"
  },
  {
    chapter:"Capítulo 8 — Sala Musical",
    title:"Cada música guarda uma parte da gente.",
    text:"Toque as músicas mais abaixo. Cada uma abre frases diferentes da nossa história.",
    art:"musica",
    badge:"Playlist do casal"
  },
  {
    chapter:"Capítulo Final",
    title:"Foi aqui que tudo começou.",
    text:"Entre todos os abraços, beijos e lembranças, ainda existe um lugar especial: a quadra.",
    art:"final",
    badge:"Heart to Heart"
  }
];

const badgesBase = [
  "O começo",
  "Missão: provar que ela estava errada",
  "Conversa que muda tudo",
  "Agora não tinha mais volta",
  "Ela disse sim",
  "Rainha dos pulinhos",
  "Potencial infinito",
  "Que cara",
  "Playlist do casal",
  "Heart to Heart",
  "Cheirosinha Suprema",
  "Especialista em Yakisoba",
  "Amante de cachorros",
  "O Gatinho estava certo"
];

const songs = [
  {
    title:"Heart to Heart",
    src:"assets/music/heart-to-heart.mp3",
    phrases:[
      "Toda história tem um começo.",
      "A nossa começou em uma quadra de basquete.",
      "Eu não estava procurando alguém.",
      "Mesmo assim, você apareceu.",
      "E tudo começou a fazer sentido de um jeito diferente."
    ]
  },
  {
    title:"Who Knows",
    src:"assets/music/who-knows.mp3",
    phrases:[
      "Quem diria?",
      "Uma quadra de basquete.",
      "Uma conversa.",
      "Um abraço.",
      "Um beijo.",
      "E uma história inteira começou a existir."
    ]
  },
  {
    title:"For the First Time",
    src:"assets/music/for-the-first-time.mp3",
    phrases:[
      "Eu não amo só os grandes momentos.",
      "Eu amo os detalhes.",
      "Os pulinhos.",
      "As brisas.",
      "Os beijos aleatórios.",
      "O jeito que você fala que me ama sem transformar isso em algo comum."
    ]
  },
  {
    title:"Needy",
    src:"assets/music/needy.mp3",
    phrases:[
      "Você é muito mais bonita do que acredita.",
      "Muito mais forte do que imagina.",
      "Muito mais capaz do que pensa.",
      "E isso é uma das coisas que mais me fazem te admirar.",
      "E quem diria...",
      "Que tudo começaria com essa música."
    ]
  },
  {
    title:"Best Part",
    src:"assets/music/best-part.mp3",
    phrases:[
      "Se eu tivesse que escolher a melhor parte dos meus dias...",
      "Eu escolheria você.",
      "De novo.",
      "E de novo.",
      "Porque a melhor memória foi viver tudo isso com você."
    ]
  }
];

let sceneIndex = 0;
let unlocked = new Set();
let currentSong = null;
let phraseIndex = 0;

const $ = (id)=>document.getElementById(id);

function unlockGame(){
  const value = $("password").value.trim().toLowerCase();
  if(value === PASSWORD){
    $("lockScreen").classList.remove("active");
    $("gameScreen").classList.add("active");
    const bg = $("bgMusic");
    bg.volume = Number($("volume").value);
    bg.play().catch(()=>{});
    renderScene();
    renderBadges();
    initMusicRoom();
    addBadge("Cheirosinha Suprema", false);
  }else{
    $("lockError").textContent = "Senha errada, Cheirosinha. Tenta lembrar do começo.";
  }
}

function renderScene(){
  const s = scenes[sceneIndex];
  $("chapterLabel").textContent = s.chapter;
  $("sceneTitle").textContent = s.title;
  $("sceneText").textContent = s.text;
  $("sceneArt").className = "scene-art " + s.art;
  addBadge(s.badge, false);
  $("nextBtn").textContent = sceneIndex === scenes.length - 1 ? "Ir para a carta final" : "Continuar";
}

function nextScene(){
  if(sceneIndex < scenes.length - 1){
    sceneIndex++;
    renderScene();
  }else{
    document.getElementById("finalLetter").scrollIntoView({behavior:"smooth"});
  }
}

function addBadge(name, rerender=true){
  if(!name) return;
  unlocked.add(name);
  if(rerender) renderBadges();
}

function renderBadges(){
  const box = $("badges");
  box.innerHTML = "";
  badgesBase.forEach(b=>{
    const div = document.createElement("div");
    div.className = "badge" + (unlocked.has(b) ? "" : " locked");
    div.textContent = (unlocked.has(b) ? "🏆 " : "🔒 ") + b;
    box.appendChild(div);
  });
}

function initMusicRoom(){
  const grid = $("musicGrid");
  grid.innerHTML = "";
  songs.forEach((song, i)=>{
    const btn = document.createElement("button");
    btn.className = "music-card";
    btn.innerHTML = "🎵<br>" + song.title;
    btn.onclick = ()=>playSong(i);
    grid.appendChild(btn);
  });
}

function playSong(i){
  currentSong = songs[i];
  phraseIndex = 0;
  const player = $("songPlayer");
  player.src = currentSong.src;
  player.play().catch(()=>{});
  $("songTitle").textContent = currentSong.title;
  $("songPhrase").textContent = currentSong.phrases[0];
  addBadge("Playlist do casal");
  if(currentSong.title === "For the First Time") addBadge("Rainha dos pulinhos");
}

function nextPhrase(){
  if(!currentSong) return;
  phraseIndex = (phraseIndex + 1) % currentSong.phrases.length;
  $("songPhrase").textContent = currentSong.phrases[phraseIndex];
}

function updateCounter(){
  const now = new Date();
  let diff = now - startDate;
  const future = diff < 0;
  diff = Math.abs(diff);
  const sec = Math.floor(diff / 1000) % 60;
  const min = Math.floor(diff / 60000) % 60;
  const hr = Math.floor(diff / 3600000) % 24;
  const days = Math.floor(diff / 86400000);
  $("counter").innerHTML = `
    <span>${future ? "faltam " : ""}${days} dias</span>
    <span>${hr} horas</span>
    <span>${min} min</span>
    <span>${sec} seg</span>
  `;
}

function heartRain(){
  const layer = $("heartsLayer");
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = Math.random() > .5 ? "❤" : "♡";
  h.style.left = Math.random()*100 + "vw";
  h.style.bottom = "-30px";
  h.style.fontSize = (18 + Math.random()*28) + "px";
  h.style.animationDuration = (5 + Math.random()*5) + "s";
  layer.appendChild(h);
  setTimeout(()=>h.remove(), 10000);
}

$("unlockBtn").addEventListener("click", unlockGame);
$("password").addEventListener("keydown", e=>{ if(e.key==="Enter") unlockGame(); });
$("nextBtn").addEventListener("click", nextScene);
$("nextPhrase").addEventListener("click", nextPhrase);
$("musicToggle").addEventListener("click", ()=>{
  const bg = $("bgMusic");
  if(bg.paused){ bg.play(); $("musicToggle").textContent = "⏸"; }
  else{ bg.pause(); $("musicToggle").textContent = "▶"; }
});
$("volume").addEventListener("input", e=>$("bgMusic").volume = Number(e.target.value));

setInterval(updateCounter, 1000);
setInterval(heartRain, 900);
updateCounter();
