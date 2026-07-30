import { formatPokemonId } from "../utils/format.js";

function getPokemonIdFromUrl(url) {
  const urlParts = url.split("/").filter(Boolean);
  const id = urlParts[urlParts.length - 1];
  return id;
}

export function renderCards(pokemons, container) {
  const cardsHtml = pokemons.map((pokemon) => {
    const pokemonName = pokemon.name;
    const pokemonId = getPokemonIdFromUrl(pokemon.url);
    const formattedPokemonId = formatPokemonId(pokemonId);
    return `
                <article class="main__card" data-pokemon-id="${pokemonId}">
  <!-- Parte superior de la Pokédex -->
  <div class="pokedex__header">
    <div class="pokedex__camera"></div>

    <div class="pokedex__lights">
      <span class="pokedex__light pokedex__light--red"></span>
      <span class="pokedex__light pokedex__light--yellow"></span>
      <span class="pokedex__light pokedex__light--green"></span>
    </div>
  </div>

  <!-- Línea divisoria -->
  <div class="pokedex__division"></div>

  <!-- Pantalla -->
  <div class="pokedex__screen-frame">
    <div class="pokedex__screen-lights">
      <span></span>
      <span></span>
    </div>

    <div class="pokedex__screen">
      <span class="card__id">#${formattedPokemonId}</span>

      <img
        class="card__image"
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png"
        alt="Imagen de ${pokemonName}"
      >

      <h2 class="card__name">${pokemonName}</h2>
    </div>

    <div class="pokedex__screen-bottom">
      <span class="pokedex__speaker-button"></span>

      <div class="pokedex__speaker">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </div>

  <!-- Controles inferiores -->
  <div class="pokedex__controls">
    <div class="pokedex__round-button"></div>

    <div class="pokedex__small-controls">
      <span></span>
      <span></span>
    </div>

    <div class="pokedex__display">
      Pokémon
    </div>

    <div class="pokedex__dpad">
      <span class="dpad__vertical"></span>
      <span class="dpad__horizontal"></span>
      <span class="dpad__center"></span>
    </div>
  </div>
</article>
            `;
  });
  container.innerHTML = cardsHtml.join("");
}
