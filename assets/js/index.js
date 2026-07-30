import { appState } from "./state/app-state.js";
import { getPokemonBySearchTerm, getPokemonInfoById, getPokemonsByPage, getPokemonDescriptionBySpeciesUrl } from "./api/pokemon.js";
import { renderCards } from "./ui/cards.js";
import { renderPagination } from "./ui/pagination.js";
import { initSidebar } from "./ui/sidebar.js";
import { closePokemonModal, openPokemonModal } from "./ui/modal.js";



const cardsContainer = document.getElementById("cards");
const spinner = document.getElementById("spinner");
const prevPage = document.getElementById("prev-page");
const nextPage = document.getElementById("next-page");
const pageSelect = document.getElementById("page");
const totalPagesLabel = document.getElementById("limit-page");
const searchForm = document.getElementById("form");
const searchInput = document.getElementById("search");
const closeModal = document.querySelector(".modal__close")


async function loadPage(page) {
  appState.isLoading = true;
  cardsContainer.classList.remove("show");
  appState.error = null;
  spinner.classList.remove("hidden");
  try {
    const pageSize = appState.pageSize;
    const pokemonPageData = await getPokemonsByPage(page, pageSize);
    const totalPages = Math.ceil(pokemonPageData.count / pageSize);

    appState.totalItems = pokemonPageData.count;
    appState.totalPages = totalPages;
    appState.pokemons = pokemonPageData.results;
    appState.currentPage = page;
    renderCards(appState.pokemons, cardsContainer);
    cardsContainer.classList.add("show");
    renderPagination(
      appState.currentPage,
      appState.totalPages,
      prevPage,
      nextPage,
      pageSelect,
      totalPagesLabel,
    );
  } catch (error) {
    appState.error = error.message;
    cardsContainer.innerHTML =
      "<p>Error al cargar los Pokémon. Vuelve a intentarlo mas tarde! </p>";
    cardsContainer.classList.add("show");
  } finally {
    appState.isLoading = false;
    spinner.classList.add("hidden");
  }
}
cardsContainer.addEventListener("click", async function(event){
  const card = event.target.closest(".main__card")
  if(!card){
    return
  }
  const pokemonId = card.dataset.pokemonId
  const pokemonData = await getPokemonInfoById(pokemonId)
  const speciesUrl = pokemonData.species.url
  const pokemonDescription = await getPokemonDescriptionBySpeciesUrl(speciesUrl)
  openPokemonModal(pokemonData, pokemonDescription)

})

closeModal.addEventListener("click", function(){
  closePokemonModal()
})

prevPage.addEventListener("click", async function () {
  const prev = appState.currentPage - 1;
  if (prev < 1) {
    return;
  }
  await loadPage(prev);
});
nextPage.addEventListener("click", async function () {
  const next = appState.currentPage + 1;
  if (next > appState.totalPages) {
    return;
  }
  await loadPage(next);
});

pageSelect.addEventListener("change", async function () {
  const selectedPage = Number(pageSelect.value);
  if (selectedPage < 1 || selectedPage > appState.totalPages) {
    return;
  }
  await loadPage(selectedPage);
});

searchForm.addEventListener("submit", async function (event) {
  //Evita que el formulario recargue la pagina
  event.preventDefault();
  //lee y saca espacios y pasa a minuscula
  const searchTerm = searchInput.value.trim().toLowerCase();
  //valida vacio
  if (!searchTerm) {
    //recargo pagina si la busqueda esta vacia.
    await loadPage(appState.currentPage);
    return;
  }
  try {
    //busca
    const foundPokemon = await getPokemonBySearchTerm(searchTerm);
    //renderiza
    renderCards([foundPokemon], cardsContainer);
    cardsContainer.classList.add("show")
  } catch (error) {
    cardsContainer.innerHTML =
      "<p>No se encontro ningun Pokémon con ese nombre o ID. </p>";
    cardsContainer.classList.add("show");
  }
});

searchInput.addEventListener("blur", async function () {
  const searchTerm = searchInput.value.trim();

  if (searchTerm == "") {
    await loadPage(appState.currentPage);
  }
});

async function init() {
  initSidebar();
  await loadPage(appState.currentPage);
}
init();


