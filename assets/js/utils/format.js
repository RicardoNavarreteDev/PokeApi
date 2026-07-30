
export function formatPokemonId(id){
    const idString = id.toString();
    const idFormatted = idString.padStart(3, '0')
    return idFormatted
}


export function formatHeight(height) {
  if (height < 10) {
    const heightCentimeters = height * 10
    return `${heightCentimeters} cm`
  }

  const heightMeters = height / 10
  return `${heightMeters} m`
}

export function formatWeight(weight){
    const weightKilograms = weight / 10
    return `${weightKilograms} kg`
}