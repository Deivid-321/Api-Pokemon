const container = document.getElementById("pokemonContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

let currentPage = 1;
const perPage = 20;
const maxPokemons = 800; // límite aproximado
const maxPage = Math.ceil(maxPokemons / perPage);

// Función principal para cargar una página
async function loadPokemons(page) {
  container.innerHTML = "<p>Cargando...</p>";

  const offset = (page - 1) * perPage;
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${perPage}&offset=${offset}`;

  const response = await fetch(url);
  const data = await response.json();

  const pokemons = data.results;
  container.innerHTML = "";

  for (const poke of pokemons) {
    const res = await fetch(poke.url);
    const details = await res.json();

    const name = details.name;
    const img = details.sprites.front_default;
    const type = details.types.map((t) => t.type.name).join(", ");
    const height = details.height / 10; // en metros
    const weight = details.weight / 10; // en kg
    const abilities = details.abilities.map((a) => a.ability.name).join(", ");

    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    card.innerHTML = `
      <h3>${name.toUpperCase()}</h3>
      <img src="${img}" alt="${name}">
      <p class="type"><strong>Tipo:</strong> ${type}</p>
      <p class="info"><strong>Peso:</strong> ${weight} kg</p>
      <p class="info"><strong>Altura:</strong> ${height} m</p>
      <p class="abilities"><strong>Habilidades:</strong> ${abilities}</p>
    `;

    container.appendChild(card);
  }

  pageNumber.textContent = `Página ${page}`;
}

// Botones de navegación
nextBtn.addEventListener("click", () => {
  if (currentPage < maxPage) {
    currentPage++;
    loadPokemons(currentPage);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadPokemons(currentPage);
  }
});

// Cargar la primera página
loadPokemons(currentPage);

