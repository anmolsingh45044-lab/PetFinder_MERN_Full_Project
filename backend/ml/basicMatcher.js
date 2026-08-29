function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

export function distanceKm(aLat, aLng, bLat, bLng) {
  const toRad = (value) => Number(value) * Math.PI / 180;
  const radius = 6371;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * radius * Math.asin(Math.sqrt(x));
}

export function predictPetMatch(lostPet, sighting) {
  let score = 0.18;
  if (normalize(lostPet.type) === normalize(sighting.type)) score += 0.12;
  if (normalize(lostPet.breed) === normalize(sighting.breed)) score += 0.22;
  if (normalize(lostPet.colour) === normalize(sighting.colour)) score += 0.18;
  if (normalize(lostPet.size) === normalize(sighting.size)) score += 0.12;

  const distance = distanceKm(lostPet.lat, lostPet.lng, sighting.lat, sighting.lng);
  if (distance <= 1) score += 0.16;
  else if (distance <= 3) score += 0.1;
  else if (distance <= 6) score += 0.05;

  if (normalize(lostPet.imageSignature) && normalize(lostPet.imageSignature) === normalize(sighting.imageSignature)) {
    score += 0.12;
  }

  return {
    probability: Math.min(0.99, Number(score.toFixed(3))),
    distanceKm: Number(distance.toFixed(2)),
    method: 'basic-mern-attribute-distance-matcher'
  };
}
