export async function getPokemonsByPage(currentPage, pageSize) {
  const offset = (currentPage - 1) * pageSize;
  const url = `https://pokeapi.co/api/v2/pokemon/?offset=${offset}&limit=${pageSize}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("No se pudieron cargar los Pokémon.");
  }
  const data = await response.json();
  return data;
}

export async function getPokemonBySearchTerm(searchTerm) {
  const trimmedSearchTerm = searchTerm.trim()
  const normalizedSearchTerm = /^\d+$/.test(trimmedSearchTerm)
    ? String(parseInt(trimmedSearchTerm, 10))
    : trimmedSearchTerm.toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${normalizedSearchTerm}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Pokémon no encontrado.");
  }
  const data = await response.json();
  return {
    name: data.name,
    url: `https://pokeapi.co/api/v2/pokemon/${data.id}/`,
  };
}

export async function getPokemonInfoById(pokemonId){
  const url = `https://pokeapi.co/api/v2/pokemon/${pokemonId}/`;
  const response = await fetch(url);
  if(!response.ok){
    throw new Error("Pokémon no encontrado.");
  }
  const data = await response.json();
  return data
}

export async function getPokemonDescriptionBySpeciesUrl(speciesUrl) {
  const response = await fetch(speciesUrl)
  if(!response.ok){
    throw new Error("Error al buscar la descripción");
  }
  const data = await response.json();
  const spanishEntry = data.flavor_text_entries.find((entry) => entry.language.name === "es" )

    if(!spanishEntry){
        throw new Error("Descripción no disponible.");
    }
    return spanishEntry.flavor_text
  
}