/* ========================================
   SURVIE DÉLIRANTE — Multi-device + 90s
   ======================================== */

const CATASTROPHES = [
  "Ton ex poste un story où il/elle est trop bien avec quelqu'un d'autre pendant que tu manges des pâtes froides.",
  "Un influenceur TikTok te cancel en live devant 40k personnes pour une blague que t'as faite en 2022.",
  "La batterie de ton téléphone tombe à 1% pile au moment où tu dois valider l'Uber qui te sauve.",
  "Le classement Snap de ta classe te met dernier et tout le monde le screenshot.",
  "Tu te réveilles et ton compte Instagram a été piraté pour poster uniquement des photos de pieds.",
  "Un groupe WhatsApp de 87 personnes décide que c'est toi le problème du groupe.",
  "Le prof projette accidentellement ton historique de recherche Google sur le grand écran.",
  "Tu reçois une notif « quelqu'un a partagé une story où tu apparais »... et c'est humiliant.",
  "Un ours polaire en trottinette électrique charge le campement pendant le after.",
  "Des clowns zombies débarquent en parachute rose sur le pique-nique du lycée.",
  "La Lune décide de tomber doucement sur le parking du lycée ce soir-même.",
  "Tes potes se transforment en géants affamés de croissants beurre et de Doliprane.",
  "Une armée de canards en armure médiévale assiège le McDo du coin.",
  "Le Wi-Fi mondial s'effondre et des golems de câbles Ethernet attaquent la salle de permanence.",
  "Un nuage de confettis toxiques recouvre le festival pendant 72 heures.",
  "Des escargots géants à vitesse de Formule 1 envahissent l'autoroute A6.",
  "Patrick Sébastien organise un concert surprise... dans ta chambre Discord.",
  "Les meubles de ton appart prennent vie et demandent le loyer en crypto.",
  "Une pluie de fourchettes rouillées s'abat pendant 6 heures non-stop sur le campus.",
  "Le soleil se transforme en ballon de baudruche et commence à se dégonfler au-dessus de Paris.",
  "Des pigeons porteurs de messages de menace en latin classique t'encerclent à la gare.",
  "Ton frigo ouvre un portail vers une dimension où tout est en mousse et en filtre VSCO.",
  "Une vague géante de mayonnaise approche de la côte à 15 nœuds.",
  "Les horloges se mettent à tourner à l'envers et le temps s'effondre pendant le contrôle.",
  "Un troupeau de vaches volantes bloque l'espace aérien au-dessus de ton lycée.",
  "Les mots de ton téléphone sortent et deviennent des créatures agressives qui jugent tes messages.",
  "Une discothèque invisible s'ouvre sous tes pieds et force tout le monde à danser du Bigflo.",
  "Des robots aspirateurs mutins déclarent l'indépendance de ton salon et votent.",
  "Le pain de mie de la boulangerie se met à marcher et réclame justice sur TikTok.",
  "Une éclipse de fromage râpé plonge le quartier dans l'obscurité odorante.",
  "Des licornes en colère organisent un blocus de toutes les stations-service.",
  "Ton ombre se détache et commence à négocier ta rançon avec des inconnus sur Instagram.",
  "Une tempête de post-it jaunes collants recouvre tout ce qui bouge dans le collège.",
  "Le filtre Beauty de ton Insta se met à fonctionner dans la vraie vie et tout le monde te regarde bizarre.",
  "Tu découvres que ton crush et ton meilleur pote sont le même compte finsta.",
  "Un challenge TikTok dangereux se répand et tout le monde te regarde comme le prochain participant."
];

const OBJECTS = [
  "une seule AirPod (la droite)",
  "une coque de téléphone cassée en 3 morceaux",
  "une gourde Stanley complètement vide",
  "un ring light portable à 2% de batterie",
  "des Crocs avec des Jibbitz random",
  "un chargeur qui ne marche que dans un seul sens",
  "une Powerbank morte depuis 2023",
  "un masque chirurgical d'avril 2020",
  "une paire de lunettes de soleil cassées",
  "un grille-pain débranché",
  "une chaussette humide",
  "un poster de Patrick Sébastien",
  "une banane en plastique",
  "un livre de recettes pour robots",
  "un trombone géant en carton",
  "une bouteille de ketchup vide",
  "un peigne sans dents",
  "une télécommande sans piles",
  "un crayon sans mine",
  "une passoire à soupe",
  "un briquet à éteindre",
  "une lampe solaire d'intérieur",
  "un clavier sans touches",
  "une ancre flottante",
  "une équerre ronde",
  "un élastique métallique",
  "une boîte d'étincelles",
  "un niveau à bulle fixe",
  "une cuillère à filtrer",
  "un extincteur à essence",
  "une corde à détourner le vent",
  "un pied de biche en plastique",
  "une gomme à tacher",
  "un seul confetti",
  "une montre à manivelle",
  "un clavier à roulettes",
  "une baignoire murale",
  "un diamant en caoutchouc",
  "un verre percé",
  "de l'eau en poudre",
  "une brosse à décoiffer",
  "un couteau à recoller",
  "des ciseaux à allonger les cheveux",
  "une lime à ajouter du métal",
  "un moteur à pédales",
  "une guitare sans cordes",
  "un livre à écouter (sans piles)",
  "un panneau « sens autorisé »",
  "un bouquet d'orties et de chardons",
  "une hache en mousse",
  "un harmonica désaccordé",
  "un hamac pour personne debout",
  "une housse de téléphone en béton",
  "un sablier rempli de confettis",
  "trois petits poussins en bronze",
  "une pierre parfaitement sphérique de 30 cm",
  "un sac de petits animaux de ferme en bois",
  "une épée longue pliée en forme de nœud",
  "un chapeau de magicien avec « wizamo » cousu dessus",
  "des AirPods Max sans le câble",
  "un hoodie oversized troué aux coudes",
  "une carte de fidélité Starbucks à 0 point",
  "un skateboard avec une seule roue",
  "une manette PS5 déchargée",
  "un pack de 24 canettes de Monster vides",
  "un filtre Instagram « soft girl » en version physique",
  "une coque MagSafe qui ne s'aimante plus",
  "un abonnement Netflix partagé qui vient d'être coupé"
];

const ELIM_REASONS = [
  (name, obj1, obj2) => `L'IA a éclaté de rire en lisant le plan de ${name}. Utiliser ${obj1} comme bouclier ? Non. Juste non. Éliminé(e) avec panache.`,
  (name, obj1) => `${name} a tenté de négocier avec la catastrophe en brandissant ${obj1}. L'IA a noté : « Courageux, mais pathétique. » Deux places perdues d'un coup.`,
  (name, obj1, obj2) => `Le combo ${obj1} + ${obj2} de ${name} a été jugé « trop optimiste pour ce niveau de chaos ». Verdict : élimination immédiate.`,
  (name) => `L'IA a mis moins de 0,3 seconde à classer le plan de ${name} dans la catégorie « sacrifice volontaire ». Adieu, et merci pour le contenu.`,
  (name, obj1) => `${name} voulait transformer ${obj1} en arme ultime. L'IA : « C'est mignon. Maintenant cours. » Éliminé(e).`,
  (name, obj1, obj2) => `Après analyse, l'IA conclut que ${name} aurait survécu 12 secondes max avec ${obj1} et ${obj2}. Trop court. Élimination.`,
  (name) => `Le plan de ${name} était tellement absurde que l'IA a dû vérifier si c'était une blague. Ce n'en était pas une. Éliminé(e) pour excès de confiance.`,
  (name, obj1) => `${name} a proposé d'utiliser ${obj1} comme moyen de distraction. L'IA : « La distraction a fonctionné... sur toi. » Sortie de piste.`,
  (name, obj1, obj2) => `L'IA a calculé 47 façons dont le plan de ${name} échoue avec ${obj1} et ${obj2}. Elle s'est arrêtée à 3 par pitié. Éliminé(e).`,
  (name) => `En lisant la réponse de ${name}, l'IA a murmuré « oh non... ». Puis elle a appuyé sur le bouton rouge. Élimination confirmée.`,
  (name, obj1) => `${name} pensait vraiment que ${obj1} allait impressionner la catastrophe. L'IA a classé ça en « delulu maximal ». Éliminé(e).`,
  (name) => `Le ratio de ${name} a été tellement violent que l'IA a décidé de le terminer elle-même. Ratio + élimination.`
];

const SURVIVE_COMMENTS = [
  (name, pts) => `${name} gagne ${pts} points de survie. L'IA a légèrement hoché la tête.`,
  (name, pts) => `${name} : +${pts} pts. « Pas mal pour quelqu'un qui n'avait que des objets de vide-grenier. »`,
  (name, pts) => `${name} survit et empoche ${pts} points. L'IA note : « Créativité borderline acceptable. »`,
  (name, pts) => `+${pts} pour ${name}. L'IA a failli sourire. Presque.`
];

// ===== STATE =====
const state = {
  isHost: false,
  peer: null,
  connections: {}, // peerId -> DataConnection (host only)
  hostConnection: null, // client only
  myPeerId: null,
  roomCode: "",
  myName: "",
  players: [], // { id, name, objects, answer, points, submitted }
  catastrophe: "",
  timer: null,
  timeLeft: 90,
  phase: "home", // home | lobby | catastrophe | writing | waiting | judgment | results | end
  submitted: false
};

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showScreen(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

function generateRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i++) code += letters[Math.floor(Math.random() * letters.length)];
  return code;
}

function pickRandom(arr, count = 1) {
  const copy = [...arr];
  const result = [];
  for (let i = 0; i < count && copy.length; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return count === 1 ? result[0] : result;
}

function getRandomObjects(n = 3) {
  return pickRandom(OBJECTS, n);
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}

function getShareLink() {
  const url = new URL(window.location.href);
  url.searchParams.set("room", state.roomCode);
  return url.toString();
}

// ===== PEER / NETWORK =====
function broadcast(msg) {
  if (!state.isHost) return;
  Object.values(state.connections).forEach(conn => {
    if (conn.open) conn.send(msg);
  });
}

function sendToHost(msg) {
  if (state.isHost || !state.hostConnection) return;
  if (state.hostConnection.open) state.hostConnection.send(msg);
}

function handleMessage(msg, fromPeerId) {
  switch (msg.type) {
    case "join":
      if (!state.isHost) return;
      if (state.players.length >= 10) {
        const conn = state.connections[fromPeerId];
        if (conn) conn.send({ type: "error", text: "Salon plein (max 10)" });
        return;
      }
      if (state.players.some(p => p.name.toLowerCase() === msg.name.toLowerCase())) {
        const conn = state.connections[fromPeerId];
        if (conn) conn.send({ type: "error", text: "Ce pseudo est déjà pris" });
        return;
      }
      state.players.push({
        id: fromPeerId,
        name: msg.name,
        objects: [],
        answer: "",
        points: 0,
        submitted: false
      });
      broadcastPlayers();
      break;

    case "players":
      state.players = msg.players;
      renderPlayerList();
      updateLobbyUI();
      break;

    case "startRound":
      state.catastrophe = msg.catastrophe;
      state.players = msg.players;
      state.submitted = false;
      startCatastrophePhase();
      break;

    case "beginWriting":
      state.players = msg.players;
      beginWritingPhase();
      break;

    case "answer":
      if (!state.isHost) return;
      const p = state.players.find(x => x.id === fromPeerId);
      if (p) {
        p.answer = msg.answer;
        p.submitted = true;
      }
      broadcast({ type: "playerSubmitted", id: fromPeerId });
      checkAllSubmitted();
      break;

    case "playerSubmitted":
      const pl = state.players.find(x => x.id === msg.id);
      if (pl) pl.submitted = true;
      updateWaitingList();
      break;

    case "judgment":
      showJudgmentThenResults(msg);
      break;

    case "nextRound":
      state.catastrophe = msg.catastrophe;
      state.players = msg.players;
      state.submitted = false;
      startCatastrophePhase();
      break;

    case "endGame":
      showFinalRanking(msg.players);
      break;

    case "error":
      $("#join-error").textContent = msg.text || "Erreur de connexion";
      showScreen("screen-join");
      break;
  }
}

function broadcastPlayers() {
  const payload = {
    type: "players",
    players: state.players.map(p => ({
      id: p.id,
      name: p.name,
      points: p.points,
      submitted: p.submitted
    }))
  };
  broadcast(payload);
  // also update host UI
  renderPlayerList();
  updateLobbyUI();
}

// ===== UI HELPERS =====
function renderPlayerList() {
  const list = $("#player-list");
  if (!list) return;
  list.innerHTML = "";
  state.players.forEach(p => {
    const li = document.createElement("li");
    const isMe = p.id === state.myPeerId;
    const isHostPlayer = state.isHost && p.id === state.myPeerId;
    li.innerHTML = `
      <span class="name">${escapeHtml(p.name)}${isMe ? " (toi)" : ""}</span>
      ${isHostPlayer ? '<span class="host-badge">Hôte</span>' : ""}
    `;
    list.appendChild(li);
  });
}

function updateLobbyUI() {
  const btn = $("#btn-start-game");
  const hint = $("#lobby-hint");
  const waitingHost = $("#waiting-host");
  if (state.isHost) {
    btn.style.display = "block";
    waitingHost.style.display = "none";
    if (state.players.length >= 3) {
      btn.disabled = false;
      hint.textContent = `${state.players.length} joueurs prêts`;
    } else {
      btn.disabled = true;
      hint.textContent = `Minimum 3 joueurs (${state.players.length}/3)`;
    }
  } else {
    btn.style.display = "none";
    waitingHost.style.display = "block";
    hint.textContent = `${state.players.length} joueur(s) dans le salon`;
  }
}

function updateShareLink() {
  const link = getShareLink();
  $("#share-link-text").textContent = link;
  $("#room-code").textContent = state.roomCode;
}

// ===== HOME / JOIN / CREATE =====
$("#btn-create").addEventListener("click", createRoom);
$("#btn-join").addEventListener("click", () => {
  showScreen("screen-join");
  $("#join-error").textContent = "";
});
$("#btn-back-from-join").addEventListener("click", () => showScreen("screen-home"));

$("#btn-join-confirm").addEventListener("click", joinRoom);
$("#join-code-input").addEventListener("input", (e) => {
  e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
});

function createRoom() {
  state.isHost = true;
  state.roomCode = generateRoomCode();
  state.myName = "Hôte"; // will be updated
  showScreen("screen-connecting");
  $("#connecting-text").textContent = "Création du salon...";

  state.peer = new Peer(state.roomCode, {
    debug: 1
  });

  state.peer.on("open", (id) => {
    state.myPeerId = id;
    state.players = [{
      id: id,
      name: "Hôte",
      objects: [],
      answer: "",
      points: 0,
      submitted: false
    }];
    // Ask host name
    const name = prompt("Ton prénom / pseudo ?", "Hôte") || "Hôte";
    state.myName = name.slice(0, 16);
    state.players[0].name = state.myName;

    updateShareLink();
    renderPlayerList();
    updateLobbyUI();
    showScreen("screen-lobby");

    state.peer.on("connection", (conn) => {
      state.connections[conn.peer] = conn;
      conn.on("data", (msg) => handleMessage(msg, conn.peer));
      conn.on("close", () => {
        delete state.connections[conn.peer];
        state.players = state.players.filter(p => p.id !== conn.peer);
        broadcastPlayers();
      });
      // send current players when they connect
      conn.on("open", () => {
        // wait for their join message
      });
    });
  });

  state.peer.on("error", (err) => {
    console.error(err);
    alert("Erreur PeerJS : " + err.type + ". Réessaie ou change de code.");
    showScreen("screen-home");
  });
}

function joinRoom() {
  const code = $("#join-code-input").value.trim().toUpperCase();
  const name = $("#join-name-input").value.trim();
  if (code.length !== 4) {
    $("#join-error").textContent = "Le code doit faire 4 lettres";
    return;
  }
  if (!name) {
    $("#join-error").textContent = "Entre un prénom / pseudo";
    return;
  }

  state.isHost = false;
  state.roomCode = code;
  state.myName = name.slice(0, 16);
  showScreen("screen-connecting");
  $("#connecting-text").textContent = "Connexion au salon " + code + "...";

  state.peer = new Peer({ debug: 1 });

  state.peer.on("open", (id) => {
    state.myPeerId = id;
    const conn = state.peer.connect(code, { reliable: true });
    state.hostConnection = conn;

    conn.on("open", () => {
      conn.send({ type: "join", name: state.myName });
      updateShareLink();
      showScreen("screen-lobby");
      $("#waiting-host").style.display = "block";
      $("#btn-start-game").style.display = "none";
    });

    conn.on("data", (msg) => handleMessage(msg, code));

    conn.on("close", () => {
      alert("Déconnecté du salon");
      location.reload();
    });
  });

  state.peer.on("error", (err) => {
    console.error(err);
    $("#join-error").textContent = "Impossible de rejoindre. Vérifie le code.";
    showScreen("screen-join");
  });
}

// Auto-join from URL
(function checkUrlRoom() {
  const params = new URLSearchParams(window.location.search);
  const room = params.get("room");
  if (room && room.length === 4) {
    $("#join-code-input").value = room.toUpperCase();
    showScreen("screen-join");
  }
})();

$("#btn-copy-link").addEventListener("click", () => {
  const link = getShareLink();
  navigator.clipboard.writeText(link).then(() => {
    const btn = $("#btn-copy-link");
    btn.textContent = "Copié !";
    setTimeout(() => { btn.textContent = "Copier le lien"; }, 1500);
  }).catch(() => {
    prompt("Copie ce lien :", link);
  });
});

// ===== GAME FLOW (HOST) =====
$("#btn-start-game").addEventListener("click", () => {
  if (!state.isHost || state.players.length < 3) return;
  startRoundAsHost();
});

function startRoundAsHost() {
  state.catastrophe = pickRandom(CATASTROPHES);
  state.players.forEach(p => {
    p.objects = getRandomObjects(3);
    p.answer = "";
    p.submitted = false;
  });

  // Send private objects only to each player + public data
  // For simplicity we send all objects to everyone (they only see their own on UI)
  // In a more secure version we'd send per-connection, but this is a party game.
  const payload = {
    type: "startRound",
    catastrophe: state.catastrophe,
    players: state.players.map(p => ({
      id: p.id,
      name: p.name,
      objects: p.objects,
      points: p.points,
      submitted: false
    }))
  };
  broadcast(payload);
  // host also starts
  state.players = payload.players;
  startCatastrophePhase();
}

function startCatastrophePhase() {
  $("#catastrophe-text").textContent = state.catastrophe;
  const mini = $("#catastrophe-players");
  mini.innerHTML = state.players.map(p => `<span>${escapeHtml(p.name)}</span>`).join("");
  showScreen("screen-catastrophe");

  // Auto advance after 5s
  setTimeout(() => {
    if (state.isHost) {
      broadcast({ type: "beginWriting", players: state.players });
    }
    beginWritingPhase();
  }, 5000);
}

function beginWritingPhase() {
  state.submitted = false;
  state.timeLeft = 90;
  const me = state.players.find(p => p.id === state.myPeerId);
  if (!me) return;

  $("#current-player-name").textContent = me.name;
  $("#catastrophe-sticky-text").textContent = state.catastrophe;
  const list = $("#objects-list");
  list.innerHTML = "";
  (me.objects || []).forEach(obj => {
    const li = document.createElement("li");
    li.textContent = obj;
    list.appendChild(li);
  });
  $("#answer-input").value = "";
  $("#answer-input").disabled = false;
  $("#btn-submit-answer").style.display = "block";
  $("#btn-submit-answer").disabled = false;
  $("#submitted-msg").style.display = "none";
  $("#char-count").textContent = "0";
  updateTimerDisplay();
  showScreen("screen-writing");
  startTimer();
}

function startTimer() {
  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      submitAnswer(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = $("#timer");
  el.textContent = state.timeLeft;
  el.classList.remove("warning", "danger");
  if (state.timeLeft <= 15) el.classList.add("danger");
  else if (state.timeLeft <= 30) el.classList.add("warning");
}

$("#answer-input").addEventListener("input", () => {
  $("#char-count").textContent = $("#answer-input").value.length;
});

$("#btn-submit-answer").addEventListener("click", () => submitAnswer(false));

function submitAnswer(auto = false) {
  if (state.submitted) return;
  state.submitted = true;
  if (state.timer) clearInterval(state.timer);

  const text = $("#answer-input").value.trim() || (auto ? "(silence gênant...)" : "(rien écrit)");
  const me = state.players.find(p => p.id === state.myPeerId);
  if (me) {
    me.answer = text;
    me.submitted = true;
  }

  $("#answer-input").disabled = true;
  $("#btn-submit-answer").style.display = "none";
  $("#submitted-msg").style.display = "block";

  if (state.isHost) {
    checkAllSubmitted();
  } else {
    sendToHost({ type: "answer", answer: text });
  }

  // Show waiting if not all done
  if (!allSubmitted()) {
    showWaitingAnswers();
  }
}

function allSubmitted() {
  return state.players.every(p => p.submitted);
}

function checkAllSubmitted() {
  if (allSubmitted()) {
    runJudgmentAsHost();
  } else {
    updateWaitingList();
    // host also sees waiting if he submitted early
    if (state.submitted) showWaitingAnswers();
  }
}

function showWaitingAnswers() {
  updateWaitingList();
  showScreen("screen-waiting-answers");
}

function updateWaitingList() {
  const list = $("#waiting-list");
  if (!list) return;
  list.innerHTML = state.players.map(p => {
    const status = p.submitted ? '<span class="done">✓ envoyé</span>' : '<span class="pending">en train d\'écrire...</span>';
    return `<li><span>${escapeHtml(p.name)}</span>${status}</li>`;
  }).join("");
}

// ===== JUDGMENT =====
function runJudgmentAsHost() {
  showScreen("screen-judgment");
  broadcast({ type: "judgment", stage: "start" });

  // Fake progress then compute
  const bar = $(".judgment-progress .bar");
  bar.style.width = "0%";
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        const result = computeJudgment();
        broadcast({ type: "judgment", stage: "result", ...result });
        applyJudgmentResult(result);
      }, 400);
    }
    bar.style.width = progress + "%";
  }, 280);
}

function showJudgmentThenResults(msg) {
  if (msg.stage === "start") {
    showScreen("screen-judgment");
    const bar = $(".judgment-progress .bar");
    bar.style.width = "0%";
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      bar.style.width = Math.min(progress, 100) + "%";
    }, 250);
  } else if (msg.stage === "result") {
    applyJudgmentResult(msg);
  }
}

function computeJudgment() {
  // Score answers (length + randomness)
  const scored = state.players.map(p => {
    let score = (p.answer || "").length;
    if (p.answer.includes("(silence") || p.answer.includes("(rien")) score = 0;
    score += Math.random() * 50;
    return { player: p, score };
  });
  scored.sort((a, b) => a.score - b.score);

  const toEliminate = scored.slice(0, Math.min(2, state.players.length - 1)).map(s => s.player.id);
  const survivors = state.players.filter(p => !toEliminate.includes(p.id));

  // Award points
  const pointsGain = {};
  survivors.forEach(p => {
    const base = 8 + Math.floor(Math.random() * 7);
    const bonus = Math.min(6, Math.floor((p.answer || "").length / 40));
    const gain = base + bonus;
    p.points += gain;
    pointsGain[p.id] = gain;
  });

  const elimDetails = toEliminate.map(id => {
    const p = state.players.find(x => x.id === id);
    const reasonFn = pickRandom(ELIM_REASONS);
    return {
      id,
      name: p.name,
      reason: reasonFn(p.name, (p.objects || [])[0] || "un truc bizarre", (p.objects || [])[1] || "un autre truc")
    };
  });

  return {
    eliminated: elimDetails,
    survivors: survivors.map(p => ({ id: p.id, name: p.name, points: p.points, gain: pointsGain[p.id] || 0 })),
    players: state.players.map(p => ({ id: p.id, name: p.name, points: p.points }))
  };
}

function applyJudgmentResult(result) {
  // Update local points
  if (result.players) {
    result.players.forEach(rp => {
      const p = state.players.find(x => x.id === rp.id);
      if (p) p.points = rp.points;
    });
  }

  // Render
  const elimContainer = $("#eliminated-list");
  elimContainer.innerHTML = "";
  (result.eliminated || []).forEach(e => {
    const card = document.createElement("div");
    card.className = "elim-card";
    card.innerHTML = `
      <div class="who">💀 ${escapeHtml(e.name)} est éliminé(e)</div>
      <div class="reason">« ${escapeHtml(e.reason)} »</div>
    `;
    elimContainer.appendChild(card);
  });

  const survContainer = $("#survivors-list");
  survContainer.innerHTML = "";
  (result.survivors || []).forEach(s => {
    const card = document.createElement("div");
    card.className = "surv-card";
    card.innerHTML = `
      <span class="name">✅ ${escapeHtml(s.name)}</span>
      <span class="pts">+${s.gain || 0} pts</span>
    `;
    survContainer.appendChild(card);
  });

  renderScoreboard(result.players || state.players);

  // Buttons only for host
  if (state.isHost) {
    $("#btn-next-round").style.display = "block";
    $("#btn-end-game").style.display = "block";
    $("#results-waiting").style.display = "none";
  } else {
    $("#btn-next-round").style.display = "none";
    $("#btn-end-game").style.display = "none";
    $("#results-waiting").style.display = "block";
  }

  showScreen("screen-results");
}

function renderScoreboard(players) {
  const board = $("#scoreboard");
  const sorted = [...(players || state.players)].sort((a, b) => b.points - a.points);
  board.innerHTML = "";
  sorted.forEach((p, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="rank">${i + 1}.</span>
      <span class="pname">${escapeHtml(p.name)}</span>
      <span class="pscore">${p.points} pts</span>
    `;
    board.appendChild(li);
  });
}

$("#btn-next-round").addEventListener("click", () => {
  if (!state.isHost) return;
  state.catastrophe = pickRandom(CATASTROPHES);
  state.players.forEach(p => {
    p.objects = getRandomObjects(3);
    p.answer = "";
    p.submitted = false;
  });
  const payload = {
    type: "nextRound",
    catastrophe: state.catastrophe,
    players: state.players.map(p => ({
      id: p.id,
      name: p.name,
      objects: p.objects,
      points: p.points,
      submitted: false
    }))
  };
  broadcast(payload);
  state.players = payload.players;
  startCatastrophePhase();
});

$("#btn-end-game").addEventListener("click", () => {
  if (!state.isHost) return;
  const sorted = [...state.players].sort((a, b) => b.points - a.points);
  broadcast({ type: "endGame", players: sorted });
  showFinalRanking(sorted);
});

function showFinalRanking(players) {
  const container = $("#final-ranking");
  container.innerHTML = "";
  const medals = ["🥇", "🥈", "🥉"];
  players.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "final-rank-item";
    div.innerHTML = `
      <span class="medal">${medals[i] || (i + 1) + "."}</span>
      <span class="fname">${escapeHtml(p.name)}</span>
      <span class="fscore">${p.points} pts</span>
    `;
    container.appendChild(div);
  });
  showScreen("screen-end");
}

$("#btn-restart").addEventListener("click", () => {
  location.href = location.pathname; // clear query params
});
