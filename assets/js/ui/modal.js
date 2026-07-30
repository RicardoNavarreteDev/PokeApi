import { formatHeight, formatWeight, formatPokemonId } from "../utils/format.js";

const modal = document.getElementById("modal");
const modalName = document.querySelector(".modal__name");
const modalId = document.querySelector(".modal__id");
const modalImg = document.querySelector(".modal__img");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.querySelector(".modal__types");
const statValues = document.querySelectorAll(".stat__value");
const statProgressBars = document.querySelectorAll(".stat__progress");
const modalDescription = document.querySelector(".modal__description");
const audioElement = document.getElementById("audio");
audioElement.volume = 0.1;
const mobileAudioButton = document.querySelector(".modal__sound--pop");
const desktopAudioButton = document.querySelector(".modal__sound");

function resetPokemonCry() {
  audioElement.pause();
  audioElement.currentTime = 0;
}

function playPokemonCry() {
  if (!audioElement.src) {
    return;
  }

  audioElement.currentTime = 0;
  audioElement.play().catch(() => {
    // Si el navegador bloquea autoplay sin gesto, el click siguiente vuelve a intentarlo.
  });
}

mobileAudioButton.addEventListener("click", playPokemonCry);
desktopAudioButton.addEventListener("click", playPokemonCry);
modal.addEventListener("close", resetPokemonCry);

export function openPokemonModal(pokemonData, pokemonDescription) {
  const pokemonCry = pokemonData.cries.latest || pokemonData.cries.legacy || "";

  modalName.textContent = pokemonData.name;
  modalId.textContent = `#${formatPokemonId(pokemonData.id)}`;
  modalImg.src = pokemonData.sprites.front_default;
  modalImg.alt = `Imagen de ${pokemonData.name}`;
  weight.textContent = formatWeight(pokemonData.weight);
  height.textContent = formatHeight(pokemonData.height);
  modalDescription.textContent = pokemonDescription;

  types.innerHTML = pokemonData.types
    .map((item) => `<span class="modal__type">${item.type.name}</span>`)
    .join("");

  pokemonData.stats.forEach((stat, index) => {
    statValues[index].textContent = stat.base_stat;
    statProgressBars[index].value = stat.base_stat;
  });

  audioElement.src = pokemonCry;
  mobileAudioButton.disabled = !pokemonCry;
  desktopAudioButton.disabled = !pokemonCry;

  modal.showModal();
}

export function closePokemonModal() {
  modal.close();
}
