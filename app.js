const grid = document.querySelector("#game-grid");
const emptyState = document.querySelector("#empty-state");
const noResults = document.querySelector("#no-results");
const count = document.querySelector("#game-count");
const search = document.querySelector("#search");

let games = [];

function renderGames() {
  const term = search.value.trim().toLowerCase();
  const visibleGames = games.filter(game =>
    [game.title, game.description, game.category].join(" ").toLowerCase().includes(term)
  );

  grid.replaceChildren();
  count.textContent = games.length + (games.length === 1 ? " GAME" : " GAMES");
  emptyState.hidden = games.length !== 0;
  noResults.hidden = games.length === 0 || visibleGames.length !== 0;
  grid.hidden = visibleGames.length === 0;

  for (const game of visibleGames) {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = game.path;
    card.setAttribute("aria-label", "Play " + game.title);

    const symbol = document.createElement("div");
    symbol.className = "game-symbol";
    symbol.textContent = game.icon || "✦";

    const title = document.createElement("h3");
    title.textContent = game.title;

    const description = document.createElement("p");
    description.textContent = game.description || "A browser game from The Game Zone.";

    const play = document.createElement("span");
    play.className = "play-label";
    play.textContent = "PLAY NOW  →";

    card.append(symbol, title, description, play);
    grid.append(card);
  }
}

search.addEventListener("input", renderGames);

fetch("games.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load game list");
    return response.json();
  })
  .then(data => {
    games = Array.isArray(data) ? data : [];
    renderGames();
  })
  .catch(error => {
    console.error(error);
    games = [];
    renderGames();
    emptyState.querySelector("p").textContent =
      "The game list couldn't be loaded. Please refresh the page in a moment.";
  });
