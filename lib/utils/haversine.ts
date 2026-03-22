import type { Commune } from '@/lib/communes'

export function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}

export function getCommunesProches(
  commune: Commune,
  allCommunes: Commune[],
  limit = 10
): (Commune & { distance: number })[] {
  return allCommunes
    .filter((c) => c.slug !== commune.slug)
    .map((c) => ({
      ...c,
      distance: getDistance(commune.lat, commune.lng, c.lat, c.lng),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
}
