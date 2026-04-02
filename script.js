const WORD_SETS = {
  classique: [
    ["Chat", "Tigre"],
    ["Mer", "Ocean"],
    ["Voiture", "Moto"],
    ["Soleil", "Lune"],
    ["Stylo", "Crayon"],
    ["Horloge", "Montre"],
    ["Ville", "Village"],
    ["Bateau", "Yacht"],
  ],
  nourriture: [
    ["Pizza", "Burger"],
    ["Pates", "Riz"],
    ["Pain", "Brioche"],
    ["Lait", "Yaourt"],
    ["Tacos", "Burrito"],
    ["Biscuit", "Gateau"],
    ["Miel", "Confiture"],
    ["Poivre", "Sel"],
  ],
  fruits: [
    ["Banane", "Mangue"],
    ["Fraise", "Cerise"],
    ["Pomme", "Poire"],
    ["Peche", "Abricot"],
    ["Citron", "Orange"],
    ["Kiwi", "Ananas"],
  ],
  animaux: [
    ["Chat", "Tigre"],
    ["Chien", "Loup"],
    ["Cheval", "Poney"],
    ["Lion", "Panthere"],
    ["Dauphin", "Requin"],
    ["Lapin", "Lievre"],
  ],
  cinema: [
    ["Batman", "Superman"],
    ["Marvel", "DC"],
    ["Jedi", "Sorcier"],
    ["Zombie", "Vampire"],
    ["Film", "Serie"],
    ["Cinema", "Theatre"],
  ],
  sport: [
    ["Football", "Rugby"],
    ["Tennis", "Padel"],
    ["Natation", "Plongeon"],
    ["Boxe", "MMA"],
    ["Ski", "Snowboard"],
    ["Cyclisme", "MotoGP"],
  ],
  voyage: [
    ["Train", "Avion"],
    ["Hotel", "Auberge"],
    ["Valise", "Sac"],
    ["Plage", "Montagne"],
    ["Carte", "Boussole"],
    ["Passeport", "Visa"],
  ],
  technologie: [
    ["Telephone", "Tablette"],
    ["Ordinateur", "Console"],
    ["Podcast", "Radio"],
    ["Streaming", "Television"],
    ["Robot", "Drone"],
    ["Clavier", "Souris"],
  ],
  metiers: [
    ["Boulanger", "Patissier"],
    ["Medecin", "Infirmier"],
    ["Professeur", "Coach"],
    ["Pilote", "Capitaine"],
    ["Policier", "Detective"],
    ["Architecte", "Ingenieur"],
  ],
  maison: [
    ["Canape", "Fauteuil"],
    ["Cuisine", "Salle a manger"],
    ["Lit", "Canape-lit"],
    ["Lampe", "Bougie"],
    ["Porte", "Fenetre"],
    ["Frigo", "Congelateur"],
  ],
  nature: [
    ["Neige", "Glace"],
    ["Foret", "Jungle"],
    ["Riviere", "Cascade"],
    ["Desert", "Savane"],
    ["Pluie", "Orage"],
    ["Volcan", "Montagne"],
  ],
  ecole: [
    ["Stylo", "Crayon"],
    ["Cartable", "Sac a dos"],
    ["Tableau", "Ecran"],
    ["Controle", "Examen"],
    ["Classe", "Amphi"],
    ["Livre", "Cahier"],
  ],
  musique: [
    ["Rap", "Pop"],
    ["Piano", "Clavier"],
    ["Guitare", "Basse"],
    ["Concert", "Festival"],
    ["Chanson", "Hymne"],
    ["Casque", "Enceinte"],
  ],
  jeuxvideo: [
    ["Pikachu", "Sonic"],
    ["Console", "PC"],
    ["Minecraft", "Roblox"],
    ["Mario", "Luigi"],
    ["FIFA", "NBA 2K"],
    ["Manette", "Joystick"],
  ],
  mode: [
    ["Chemise", "Tshirt"],
    ["Basket", "Chaussure"],
    ["Veste", "Manteau"],
    ["Casquette", "Bonnet"],
    ["Jean", "Pantalon"],
    ["Bague", "Bracelet"],
  ],
};

const CATEGORY_META = {
  classique: { label: "Classique", accent: "Bleu Nuit" },
  nourriture: { label: "Nourriture", accent: "Epicé" },
  fruits: { label: "Fruits", accent: "Vitaminé" },
  animaux: { label: "Animaux", accent: "Sauvage" },
  cinema: { label: "Cinema", accent: "Projecteur" },
  sport: { label: "Sport", accent: "Energie" },
  voyage: { label: "Voyage", accent: "Aventure" },
  technologie: { label: "Technologie", accent: "Neon" },
  metiers: { label: "Metiers", accent: "Atelier" },
  maison: { label: "Maison", accent: "Cosy" },
  nature: { label: "Nature", accent: "Brume" },
  ecole: { label: "Ecole", accent: "Carnet" },
  musique: { label: "Musique", accent: "Scene" },
  jeuxvideo: { label: "Jeux video", accent: "Arcade" },
  mode: { label: "Mode", accent: "Studio" },
};

const app = document.querySelector("#app");
const appShell = document.querySelector(".app-shell");

const state = {
  screen: "home",
  settings: {
    players: 4,
    undercover: 1,
    white: 1,
    category: "classique",
    timedDebate: true,
    discussionMinutes: 2,
    firstSpeakerRole: "random",
    musicEnabled: false,
    musicVolume: 42,
    backgroundTheme: "fiesta",
    fontTheme: "fiesta",
    settingsOpen: false,
    creditsOpen: false,
    announcementOpen: true,
    names: ["Lina", "Noah", "Maya", "Theo"],
  },
  game: null,
  revealVisible: false,
  selectedVote: null,
  discussionTimer: null,
  audio: null,
};

function render() {
  appShell.dataset.theme = state.settings.backgroundTheme;
  appShell.dataset.fontTheme = state.settings.fontTheme;

  switch (state.screen) {
    case "home":
      renderHome();
      break;
    case "setup":
      renderSetup();
      break;
    case "reveal":
      renderReveal();
      break;
    case "discussion":
      renderDiscussion();
      break;
    case "vote":
      renderVote();
      break;
    case "result":
      renderResult();
      break;
    case "final":
      renderFinal();
      break;
    default:
      renderHome();
  }
}

function renderHome() {
  app.innerHTML = `
    <section class="view">
      ${
        state.settings.announcementOpen
          ? `
            <div class="announcement-overlay">
              <div class="panel stack announcement-panel">
                <div class="settings-head">
                  <div>
                    <span class="eyebrow">Bienvenue</span>
                    <h3>Undercover Custom</h3>
                  </div>
                  <button class="tiny-close" data-action="close-announcement">Fermer</button>
                </div>
                <p class="subtitle">Une version complete d'Undercover jouable directement dans le navigateur, inspiree de l'application mais personnalisee pour une meilleure ambiance de groupe.</p>
                <div class="announcement-grid">
                  <div class="announcement-item">
                    <strong>Roles</strong>
                    <span>Undercover, Mister White, civils et reveal secret joueur par joueur.</span>
                  </div>
                  <div class="announcement-item">
                    <strong>Bibliotheque</strong>
                    <span>Beaucoup de themes, mots proches, configuration rapide et prenoms personnalisables.</span>
                  </div>
                  <div class="announcement-item">
                    <strong>Partie</strong>
                    <span>Ordre de passage, chrono optionnel, vote propre, ecran final et roles reveles.</span>
                  </div>
                  <div class="announcement-item">
                    <strong>Style</strong>
                    <span>Fonds, polices, musique, animations, credits et interface premium.</span>
                  </div>
                </div>
                <button class="primary-button" data-action="close-announcement">Entrer dans le jeu</button>
              </div>
            </div>
          `
          : ""
      }

      <div class="hero hero-large">
        <span class="eyebrow">Party Game Premium</span>
        <h1 class="title">UNDERCOVER</h1>
        <p class="subtitle">Une version locale plus elegante, plus lisible et plus complete pour vos parties autour d'un seul ecran.</p>
      </div>

      <div class="panel stack panel-hero">
        <div class="button-row">
          <button class="primary-button" data-action="go-setup">Nouvelle partie</button>
          <button class="secondary-button" data-action="toggle-settings">Parametres</button>
          <button class="secondary-button" data-action="toggle-credits">Credits</button>
        </div>
        <p class="helper small">Choisissez les prenoms, le theme, qui peut commencer, et si vous voulez un chronometre de debat ou un mode libre.</p>
      </div>

      ${
        state.settings.creditsOpen
          ? `
            <div class="panel stack credits-panel">
              <div class="settings-head">
                <div>
                  <span class="eyebrow">Credits</span>
                  <h3>Infos du projet</h3>
                </div>
                <button class="tiny-close" data-action="toggle-credits">Fermer</button>
              </div>

              <div class="final-grid">
                <div class="final-line">
                  <span>Creation</span>
                  <strong>leandre23pixels</strong>
                </div>
                <div class="final-line">
                  <span>Jeu</span>
                  <strong>Undercover custom web edition</strong>
                </div>
                <div class="final-line">
                  <span>Musique</span>
                  <strong>Salsa Latin Party Music</strong>
                </div>
                <div class="final-line">
                  <span>Auteur</span>
                  <strong>Tunetank</strong>
                </div>
                <div class="final-line">
                  <span>Source</span>
                  <strong>Pixabay</strong>
                </div>
                <div class="final-line">
                  <span>Licence</span>
                  <strong>Pixabay Content License</strong>
                </div>
              </div>
            </div>
          `
          : ""
      }

      ${
        state.settings.settingsOpen
          ? `
            <div class="panel stack settings-panel">
              <div class="settings-head">
                <div>
                  <span class="eyebrow">Parametres</span>
                  <h3>Son et fond</h3>
                </div>
                <button class="tiny-close" data-action="toggle-settings">Fermer</button>
              </div>

              <div class="stack">
                <div class="setup-label">
                  <strong>Musique</strong>
                  <span>Active la piste et regle son volume general.</span>
                </div>
                <div class="pill-row">
                  <button class="pill ${state.settings.musicEnabled ? "active" : ""}" data-action="toggle-music">
                    ${state.settings.musicEnabled ? "Couper la musique" : "Activer la musique"}
                  </button>
                </div>
                <label class="slider-row">
                  <span>Volume</span>
                  <input type="range" min="0" max="100" value="${state.settings.musicVolume}" data-field="music-volume" />
                  <strong>${state.settings.musicVolume}%</strong>
                </label>
              </div>

              <div class="stack">
                <div class="setup-label">
                  <strong>Selection des fonds</strong>
                  <span>Choisis l'ambiance visuelle de l'ecran d'accueil et du jeu.</span>
                </div>
                <div class="background-grid">
                  ${[
                    ["fiesta", "Fiesta"],
                    ["sunset", "Sunset"],
                    ["neon", "Neon"],
                    ["tropical", "Tropical"],
                  ]
                    .map(
                      ([value, label]) => `
                        <button class="background-card ${state.settings.backgroundTheme === value ? "active" : ""}" data-action="set-background" data-value="${value}">
                          <span>${label}</span>
                        </button>
                      `
                    )
                    .join("")}
                </div>
              </div>

              <div class="stack">
                <div class="setup-label">
                  <strong>Polices</strong>
                  <span>Change le style typographique du jeu selon l'ambiance voulue.</span>
                </div>
                <div class="background-grid">
                  ${[
                    ["fiesta", "Fiesta"],
                    ["editorial", "Editorial"],
                    ["arcade", "Arcade"],
                    ["clean", "Clean"],
                    ["chic", "Chic"],
                    ["club", "Club"],
                  ]
                    .map(
                      ([value, label]) => `
                        <button class="background-card font-card ${state.settings.fontTheme === value ? "active" : ""}" data-action="set-font-theme" data-value="${value}">
                          <span>${label}</span>
                        </button>
                      `
                    )
                    .join("")}
                </div>
              </div>

            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderSetup() {
  const settings = state.settings;
  const playerCards = Array.from({ length: settings.players }, (_, index) => {
    const value = settings.names[index] || "";
    return `
      <label class="name-card">
        <span>Joueur ${index + 1}</span>
        <input
          class="text-input"
          type="text"
          maxlength="20"
          value="${escapeHtml(value)}"
          data-field="player-name"
          data-index="${index}"
          placeholder="Prenom"
        />
      </label>
    `;
  }).join("");

  app.innerHTML = `
    <section class="view">
      <div class="hero">
        <span class="eyebrow">Configuration</span>
        <h1 class="title title-medium">Personnalisez la partie</h1>
        <p class="subtitle">Reglez les roles, choisissez le theme, preparez les prenoms et lancez une partie beaucoup plus propre visuellement.</p>
      </div>

      <div class="setup-grid">
        ${setupStepper("Joueurs", "Nombre total de personnes autour du telephone.", "players", settings.players, 3, 12)}
        ${setupStepper("Undercover", "Joueurs avec le mot different.", "undercover", settings.undercover, 1, Math.max(1, settings.players - 1))}
        ${setupStepper("Mister White", "Joueurs sans mot.", "white", settings.white, 0, Math.max(0, settings.players - settings.undercover - 1))}
        ${setupStepper("Minutes debat", "Utilise seulement si le chrono est actif.", "discussionMinutes", settings.discussionMinutes, 1, 10, !settings.timedDebate)}
      </div>

      <div class="setup-card stack">
        <div class="setup-label">
          <strong>Bibliotheque de themes</strong>
          <span>Une selection plus riche de mots proches pour varier les parties.</span>
        </div>
        <div class="theme-grid">
          ${Object.keys(WORD_SETS)
            .map((key) => {
              const active = settings.category === key ? "active" : "";
              return `
                <button class="theme-card ${active}" data-action="set-category" data-value="${key}">
                  <strong>${labelCategory(key)}</strong>
                  <span>${CATEGORY_META[key]?.accent || "Theme"}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="setup-grid two-columns">
        <div class="setup-card stack">
          <div class="setup-label">
            <strong>Ouverture du debat</strong>
            <span>Choisissez quel type de joueur peut commencer le premier indice.</span>
          </div>
          <div class="pill-row">
            ${[
              ["random", "Aleatoire"],
              ["civilian", "Civil"],
              ["undercover", "Undercover"],
              ["white", "Mister White"],
            ]
              .map(
                ([value, label]) => `
                  <button class="pill ${settings.firstSpeakerRole === value ? "active" : ""}" data-action="set-first-speaker" data-value="${value}">
                    ${label}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="setup-card stack">
          <div class="setup-label">
            <strong>Rythme de partie</strong>
            <span>Gardez un chrono strict ou laissez la discussion libre.</span>
          </div>
          <p class="helper small">${settings.timedDebate ? `Chrono actuel : ${settings.discussionMinutes} min` : "Chrono desactive"}</p>
          <div class="pill-row">
            <button class="pill ${settings.timedDebate ? "active" : ""}" data-action="set-timed" data-value="true">Avec chrono</button>
            <button class="pill ${!settings.timedDebate ? "active" : ""}" data-action="set-timed" data-value="false">Sans chrono</button>
            <button class="pill ${settings.musicEnabled ? "active" : ""}" data-action="toggle-music">Musique ${state.settings.musicEnabled ? "ON" : "OFF"}</button>
          </div>
        </div>
      </div>

      <div class="setup-card stack">
        <div class="setup-label">
          <strong>Prenoms des joueurs</strong>
          <span>Chaque joueur a maintenant sa propre carte de saisie pour aller plus vite et plus proprement.</span>
        </div>
        <div class="names-grid">
          ${playerCards}
        </div>
      </div>

      <div class="panel button-row">
        <button class="primary-button" data-action="start-game">Lancer la partie</button>
        <button class="secondary-button" data-action="go-home">Retour</button>
      </div>
    </section>
  `;
}

function renderReveal() {
  const current = currentRevealPlayer();
  const roleClass = current.role === "white" ? "role-white" : current.role === "undercover" && state.revealVisible ? "role-undercover" : "";

  app.innerHTML = `
    <section class="view">
      <div class="hero">
        <span class="eyebrow">Distribution secrete</span>
        <h1 class="title title-medium">Joueur ${current.number}</h1>
        <p class="subtitle">Joueur ${current.number} sur ${state.game.players.length} · passez le telephone au joueur suivant. Lui seul doit regarder la carte.</p>
      </div>

      <div class="reveal-card ${roleClass} ${state.revealVisible ? "revealed" : "concealed"}">
        ${
          state.revealVisible
            ? `
              <div class="stack">
                <p class="secret-label">Information secrete</p>
                <h2 class="secret-word">${escapeHtml(displaySecret(current))}</h2>
                <p class="helper">${escapeHtml(roleHint(current.role))}</p>
              </div>
            `
            : `
              <div class="stack">
                <p class="secret-label">Pret ?</p>
                <h2 class="secret-word">Voir ton mot</h2>
                <p class="helper">Appuie, memorise, puis cache avant de passer au joueur suivant.</p>
              </div>
            `
        }
      </div>

      <div class="panel quick-info">
        <div>
          <strong>Theme</strong>
          <span>${escapeHtml(state.game.themeLabel)}</span>
        </div>
        <div>
          <strong>Joueurs</strong>
          <span>${state.game.players.length}</span>
        </div>
      </div>

      <div class="button-row">
        <button class="primary-button" data-action="${state.revealVisible ? "hide-next" : "toggle-reveal"}">${state.revealVisible ? nextRevealLabel() : "Reveler"}</button>
        <button class="secondary-button" data-action="reset-game">Recommencer</button>
      </div>
    </section>
  `;
}

function renderDiscussion() {
  const timed = state.settings.timedDebate;
  const seconds = state.game.discussionSeconds;
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const orderedPlayers = orderedDiscussionPlayers();

  app.innerHTML = `
    <section class="view">
      <div class="round-banner">
        <span class="eyebrow">Tour ${state.game.round}</span>
        <h2>Discussion</h2>
        <div class="countdown">${timed ? time : "Libre"}</div>
        <p class="helper">Discutez librement, puis passez au vote quand le groupe est pret.</p>
      </div>

      <div class="panel stack">
        <h3>Ordre de passage</h3>
        <div class="status-grid">
          ${orderedPlayers
            .map(
              (player, index) => `
                <div class="player-chip">
                  <strong>${index + 1}. ${escapeHtml(shortName(player.name))}</strong>
                  <span>Ordre de passage</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="panel stack">
        <h3>Options du debat</h3>
        <p class="helper">${timed ? "Le chrono peut etre lance, mis en pause ou reinitialise." : "Vous etes en debat libre. Passez au vote quand vous voulez."}</p>
      </div>

      <div class="button-row">
        ${
          timed
            ? `
              <div class="inline-actions">
                <button class="primary-button" data-action="${state.discussionTimer ? "pause-discussion" : "start-discussion"}">${state.discussionTimer ? "Pause" : "Demarrer le chrono"}</button>
                <button class="secondary-button" data-action="reset-discussion">Reinitialiser</button>
              </div>
            `
            : ""
        }
        <button class="secondary-button" data-action="go-vote">Passer au vote</button>
      </div>
    </section>
  `;
}

function renderVote() {
  app.innerHTML = `
    <section class="view">
      <div class="hero">
        <span class="eyebrow">Vote</span>
        <h1 class="title title-medium">Qui eliminer ?</h1>
        <p class="subtitle">Selectionnez le joueur choisi par le groupe. Le telephone reste un arbitre discret.</p>
      </div>

      <div class="player-list">
        ${alivePlayers()
          .map(
            (player) => `
              <button class="vote-card ${state.selectedVote === player.id ? "selected" : ""}" data-action="select-vote" data-id="${player.id}">
                <div class="avatar">${escapeHtml(initials(player.name))}</div>
                <div class="grow">
                  <strong>${escapeHtml(player.name)}</strong>
                </div>
              </button>
            `
          )
          .join("")}
      </div>

      <div class="button-row">
        <button class="danger-button" data-action="confirm-vote" ${state.selectedVote ? "" : "disabled"}>Confirmer l'elimination</button>
        <button class="secondary-button" data-action="back-discussion">Retour discussion</button>
      </div>
    </section>
  `;
}

function renderResult() {
  const result = state.game.lastResult;

  app.innerHTML = `
    <section class="view">
      <div class="result-spotlight ${result.role === "civilian" ? "safe" : ""}">
        <div>
          <span class="eyebrow">Revelation</span>
          <h2>${result.title}</h2>
          <p>${escapeHtml(result.message)}</p>
        </div>
      </div>

      <div class="panel stack">
        <div class="final-grid">
          <div class="final-line">
            <span>Joueur elimine</span>
            <strong>${escapeHtml(result.player.name)}</strong>
          </div>
          <div class="final-line">
            <span>Role</span>
            <strong>${roleLabel(result.player.role)}</strong>
          </div>
          <div class="final-line">
            <span>Tour</span>
            <strong>${state.game.round}</strong>
          </div>
        </div>
      </div>

      <div class="button-row">
        <button class="primary-button" data-action="${state.game.winner ? "go-final" : "next-round"}">${state.game.winner ? "Voir la fin de partie" : "Tour suivant"}</button>
      </div>
    </section>
  `;
}

function renderFinal() {
  const winner = winnerCopy(state.game.winner);

  app.innerHTML = `
    <section class="view">
      <div class="result-spotlight ${state.game.winner === "civilians" ? "safe" : ""}">
        <div>
          <span class="eyebrow">Fin de partie</span>
          <h2>${winner.title}</h2>
          <p>${winner.message}</p>
        </div>
      </div>

      <div class="panel stack">
        <h3>Repartition finale</h3>
        <div class="final-grid">
          ${state.game.players
            .map(
              (player) => `
                <div class="final-line">
                  <span>${escapeHtml(player.name)}</span>
                  <span>${roleLabel(player.role)}${player.eliminated ? " · elimine" : " · survivant"}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="button-row">
        <button class="primary-button" data-action="restart-setup">Nouvelle partie</button>
        <button class="secondary-button" data-action="go-home">Accueil</button>
      </div>
    </section>
  `;
}

function setupStepper(title, description, key, value, min, max, disabled = false) {
  return `
    <div class="setup-card">
      <div class="setup-row">
        <div class="setup-label">
          <strong>${title}</strong>
          <span>${description}</span>
        </div>
        <div class="stepper">
          <button data-action="adjust-setting" data-key="${key}" data-delta="-1" ${disabled || value <= min ? "disabled" : ""}>-</button>
          <div class="stepper-value">${value}</div>
          <button data-action="adjust-setting" data-key="${key}" data-delta="1" ${disabled || value >= max ? "disabled" : ""}>+</button>
        </div>
      </div>
    </div>
  `;
}

function labelCategory(key) {
  return CATEGORY_META[key]?.label || key;
}

function roleLabel(role) {
  if (role === "undercover") return "Undercover";
  if (role === "white") return "Mister White";
  return "Civil";
}

function roleHint(role) {
  if (role === "white") return "Tu n'as aucun mot. Ecoute bien et improvise.";
  return "Ce mot ne te dit pas si tu es civil ou undercover. Reste subtil.";
}

function displaySecret(player) {
  if (player.role === "white") return "Aucun mot";
  return player.word;
}

function currentRevealPlayer() {
  return state.game.players[state.game.revealIndex];
}

function advanceRevealTurn() {
  if (state.game.revealIndex >= state.game.players.length - 1) {
    state.screen = "discussion";
    return;
  }

  state.game.revealIndex += 1;
}

function nextRevealLabel() {
  const isLast = state.game.revealIndex >= state.game.players.length - 1;
  return isLast ? "Commencer la discussion" : "Cacher et passer";
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeNames() {
  const names = [];
  for (let index = 0; index < state.settings.players; index += 1) {
    const raw = state.settings.names[index] || "";
    names.push(raw.trim() || `Joueur ${index + 1}`);
  }
  state.settings.names = names;
}

function adjustSettings(key, delta) {
  const settings = state.settings;

  if (key === "players") {
    settings.players = clamp(settings.players + delta, 3, 12);
    settings.undercover = clamp(settings.undercover, 1, settings.players - 1);
    settings.white = clamp(settings.white, 0, settings.players - settings.undercover - 1);
    normalizeNames();
  } else if (key === "undercover") {
    settings.undercover = clamp(settings.undercover + delta, 1, settings.players - 1);
    settings.white = clamp(settings.white, 0, settings.players - settings.undercover - 1);
  } else if (key === "white") {
    settings.white = clamp(settings.white + delta, 0, settings.players - settings.undercover - 1);
  } else if (key === "discussionMinutes") {
    settings.discussionMinutes = clamp(settings.discussionMinutes + delta, 1, 10);
  }
}

function pickWordPair(category) {
  const choices = WORD_SETS[category] || WORD_SETS.classique;
  const pair = randomItem(choices);
  return [pair[0], pair[1], labelCategory(category)];
}

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `player-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function chooseStarter(players, preferredRole) {
  const alive = players.filter((player) => !player.eliminated);
  const exactMatch = preferredRole === "random" ? [] : alive.filter((player) => player.role === preferredRole);
  return randomItem(exactMatch.length ? exactMatch : alive);
}

function createGameFromSettings() {
  normalizeNames();

  const settings = state.settings;
  const [civilianWord, undercoverWord, themeLabel] = pickWordPair(settings.category);
  const roles = [
    ...Array(settings.players - settings.undercover - settings.white).fill("civilian"),
    ...Array(settings.undercover).fill("undercover"),
    ...Array(settings.white).fill("white"),
  ];

  shuffle(roles);

  const players = roles.map((role, index) => ({
    id: createId(),
    number: index + 1,
    name: settings.names[index],
    role,
    word: role === "civilian" ? civilianWord : role === "undercover" ? undercoverWord : null,
    eliminated: false,
  }));

  state.game = {
    round: 1,
    themeLabel,
    civilianWord,
    undercoverWord,
    players,
    revealIndex: 0,
    discussionSeconds: settings.discussionMinutes * 60,
    currentStarter: chooseStarter(players, settings.firstSpeakerRole),
    lastResult: null,
    winner: null,
  };

  clearDiscussionTimer();
  state.revealVisible = false;
  state.selectedVote = null;
}

function alivePlayers() {
  return state.game.players.filter((player) => !player.eliminated);
}

function orderedDiscussionPlayers() {
  const alive = alivePlayers();
  const startIndex = alive.findIndex((player) => player.id === state.game.currentStarter.id);
  if (startIndex < 0) return alive;
  return [...alive.slice(startIndex), ...alive.slice(0, startIndex)];
}

function processVote() {
  const player = state.game.players.find((entry) => entry.id === state.selectedVote);
  if (!player) return;

  player.eliminated = true;
  state.game.lastResult = {
    player,
    role: player.role,
    title: resultTitle(player.role),
    message: resultMessage(player),
  };
  state.game.winner = checkWinner();
  state.selectedVote = null;
}

function resultTitle(role) {
  if (role === "undercover") return "UNDERCOVER";
  if (role === "white") return "MISTER WHITE";
  return "CIVIL";
}

function resultMessage(player) {
  if (player.role === "undercover") return `${player.name} etait Undercover.`;
  if (player.role === "white") return `${player.name} etait Mister White.`;
  return `${player.name} etait Civil.`;
}

function checkWinner() {
  const alive = alivePlayers();
  const undercover = alive.filter((player) => player.role === "undercover").length;
  const white = alive.filter((player) => player.role === "white").length;
  const civilians = alive.filter((player) => player.role === "civilian").length;

  if (undercover === 0 && white === 0) return "civilians";
  if (undercover >= civilians && undercover > 0) return "undercover";
  if (white > 0 && alive.length <= 2) return "white";
  return null;
}

function winnerCopy(winner) {
  if (winner === "undercover") {
    return {
      title: "Victoire Undercover",
      message: "Les intrus ont conserve assez de presence pour retourner la table.",
    };
  }
  if (winner === "white") {
    return {
      title: "Victoire Mister White",
      message: "Mister White a survécu assez longtemps pour s'echapper du soupçon.",
    };
  }
  return {
    title: "Victoire des civils",
    message: "Tous les roles speciaux ont ete identifies. Belle lecture collective.",
  };
}

function nextRound() {
  state.game.round += 1;
  state.game.discussionSeconds = state.settings.discussionMinutes * 60;
  state.game.currentStarter = chooseStarter(alivePlayers(), state.settings.firstSpeakerRole);
  clearDiscussionTimer();
}

function clearDiscussionTimer() {
  if (!state.discussionTimer) return;
  clearInterval(state.discussionTimer);
  state.discussionTimer = null;
}

function startDiscussionTimer() {
  if (state.discussionTimer || !state.settings.timedDebate) return;

  state.discussionTimer = setInterval(() => {
    if (state.screen !== "discussion") {
      clearDiscussionTimer();
      return;
    }

    state.game.discussionSeconds = Math.max(0, state.game.discussionSeconds - 1);
    if (state.game.discussionSeconds === 0) {
      clearDiscussionTimer();
      state.screen = "vote";
    }
    render();
  }, 1000);
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((chunk) => chunk[0]?.toUpperCase() || "")
    .join("");
}

function shortName(name) {
  return name.length > 12 ? `${name.slice(0, 12)}...` : name;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toggleMusic() {
  state.settings.musicEnabled = !state.settings.musicEnabled;
  if (state.settings.musicEnabled) {
    startMusic();
  } else {
    stopMusic();
  }
}

function startMusic() {
  if (!state.audio) {
    const audio = new Audio("./music.mp3.mp3");
    audio.loop = true;
    audio.volume = state.settings.musicVolume / 100;
    state.audio = audio;
  }

  state.audio.play().catch(() => {
    state.settings.musicEnabled = false;
    state.audio = null;
    render();
  });
}

function stopMusic() {
  if (!state.audio) return;
  state.audio.pause();
  state.audio.currentTime = 0;
  state.audio = null;
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const { action } = target.dataset;

  if (action === "go-setup") {
    state.screen = "setup";
  }

  if (action === "go-home") {
    clearDiscussionTimer();
    state.screen = "home";
  }

  if (action === "toggle-music") {
    toggleMusic();
  }

  if (action === "toggle-settings") {
    state.settings.settingsOpen = !state.settings.settingsOpen;
  }

  if (action === "toggle-credits") {
    state.settings.creditsOpen = !state.settings.creditsOpen;
  }

  if (action === "close-announcement") {
    state.settings.announcementOpen = false;
  }

  if (action === "set-background") {
    state.settings.backgroundTheme = target.dataset.value;
  }

  if (action === "set-font-theme") {
    state.settings.fontTheme = target.dataset.value;
  }

  if (action === "adjust-setting") {
    adjustSettings(target.dataset.key, Number(target.dataset.delta));
  }

  if (action === "set-category") {
    state.settings.category = target.dataset.value;
  }

  if (action === "set-first-speaker") {
    state.settings.firstSpeakerRole = target.dataset.value;
  }

  if (action === "set-timed") {
    state.settings.timedDebate = target.dataset.value === "true";
    clearDiscussionTimer();
  }

  if (action === "start-game") {
    createGameFromSettings();
    state.screen = "reveal";
  }

  if (action === "toggle-reveal") {
    state.revealVisible = true;
  }

  if (action === "hide-next") {
    state.revealVisible = false;
    advanceRevealTurn();
  }

  if (action === "start-discussion") {
    startDiscussionTimer();
  }

  if (action === "pause-discussion") {
    clearDiscussionTimer();
  }

  if (action === "reset-discussion") {
    clearDiscussionTimer();
    state.game.discussionSeconds = state.settings.discussionMinutes * 60;
  }

  if (action === "go-vote") {
    clearDiscussionTimer();
    state.screen = "vote";
  }

  if (action === "select-vote") {
    state.selectedVote = target.dataset.id;
  }

  if (action === "confirm-vote" && state.selectedVote) {
    processVote();
    state.screen = "result";
  }

  if (action === "back-discussion") {
    state.screen = "discussion";
  }

  if (action === "next-round") {
    nextRound();
    state.screen = "discussion";
  }

  if (action === "go-final") {
    state.screen = "final";
  }

  if (action === "restart-setup") {
    clearDiscussionTimer();
    state.screen = "setup";
  }

  if (action === "reset-game") {
    createGameFromSettings();
    state.screen = "reveal";
  }

  render();
});

app.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;

  if (target.dataset.field === "music-volume") {
    state.settings.musicVolume = Number(target.value);
    if (state.audio) {
      state.audio.volume = state.settings.musicVolume / 100;
    }
    render();
    return;
  }

  if (target.dataset.field === "player-name") {
    const index = Number(target.dataset.index);
    state.settings.names[index] = target.value;
  }
});

render();
