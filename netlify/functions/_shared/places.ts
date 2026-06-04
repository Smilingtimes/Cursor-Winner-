const API = 'https://maps.googleapis.com/maps/api'

export interface PlaceResult {
  placeId: string
  name: string
  lat: number
  lng: number
  rating: number
  reviewCount: number
  priceLevel: number | null
  address: string
  website?: string
  openNow?: boolean | null
  types?: string[]
}

export interface MapsDataResult {
  places: PlaceResult[]
  center: { lat: number; lng: number }
  marketSummary: {
    competitorsNearby: number
    avgRating: number
    totalReviews: number
    priceLevelSpread: number[]
  }
}

function getMapsKey(): string {
  return process.env.GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY || ''
}

export async function geocodeCity(
  city: string,
  state: string,
  apiKey: string,
): Promise<{ lat: number; lng: number } | null> {
  const q = encodeURIComponent(`${city}, ${state}`)
  const url = `${API}/geocode/json?address=${q}&key=${apiKey}`
  const res = await fetch(url)
  const data = (await res.json()) as {
    results?: { geometry: { location: { lat: number; lng: number } } }[]
    status?: string
  }
  if (data.status && data.status !== 'OK') return null
  const loc = data.results?.[0]?.geometry?.location
  return loc ?? null
}

export async function searchNearby(
  lat: number,
  lng: number,
  radiusMiles: number,
  keyword: string,
  apiKey: string,
): Promise<PlaceResult[]> {
  const radiusMeters = Math.min(radiusMiles * 1609, 50000)
  const url = `${API}/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusMeters}&keyword=${encodeURIComponent(keyword)}&key=${apiKey}`
  const res = await fetch(url)
  const data = (await res.json()) as {
    results?: {
      place_id: string
      name: string
      geometry: { location: { lat: number; lng: number } }
      rating?: number
      user_ratings_total?: number
      price_level?: number
      vicinity?: string
      business_status?: string
    }[]
    status?: string
  }

  if (data.status && data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places nearby search: ${data.status}`)
  }

  const base = (data.results ?? [])
    .filter((p) => p.business_status !== 'CLOSED_PERMANENTLY')
    .slice(0, 15)

  const enriched: PlaceResult[] = []
  for (const p of base) {
    const details = await fetchPlaceDetails(p.place_id, apiKey)
    enriched.push({
      placeId: p.place_id,
      name: p.name,
      lat: p.geometry.location.lat,
      lng: p.geometry.location.lng,
      rating: p.rating ?? details?.rating ?? 0,
      reviewCount: p.user_ratings_total ?? details?.reviewCount ?? 0,
      priceLevel: p.price_level ?? details?.priceLevel ?? null,
      address: details?.address ?? p.vicinity ?? '',
      website: details?.website,
      openNow: details?.openNow ?? null,
      types: details?.types,
    })
  }

  return enriched
}

async function fetchPlaceDetails(
  placeId: string,
  apiKey: string,
): Promise<{
  rating?: number
  reviewCount?: number
  priceLevel?: number | null
  address?: string
  website?: string
  openNow?: boolean | null
  types?: string[]
} | null> {
  const fields = 'rating,user_ratings_total,price_level,formatted_address,website,opening_hours,types'
  const url = `${API}/place/details/json?place_id=${placeId}&fields=${fields}&key=${apiKey}`
  const res = await fetch(url)
  const data = (await res.json()) as {
    result?: {
      rating?: number
      user_ratings_total?: number
      price_level?: number
      formatted_address?: string
      website?: string
      opening_hours?: { open_now?: boolean }
      types?: string[]
    }
    status?: string
  }
  if (data.status !== 'OK' || !data.result) return null
  const r = data.result
  return {
    rating: r.rating,
    reviewCount: r.user_ratings_total,
    priceLevel: r.price_level ?? null,
    address: r.formatted_address,
    website: r.website,
    openNow: r.opening_hours?.open_now ?? null,
    types: r.types,
  }
}

export async function fetchMapsData(body: {
  city?: string
  state?: string
  radius?: number
  businessType?: string
  keyword?: string
}): Promise<MapsDataResult> {
  const apiKey = getMapsKey()
  if (!apiKey) throw new Error('GOOGLE_MAPS_API_KEY not configured')

  const city = String(body.city ?? '').slice(0, 100)
  const state = String(body.state ?? '').slice(0, 50)
  const radius = Math.min(Math.max(Number(body.radius) || 5, 1), 25)
  const keyword = String(body.keyword || body.businessType || 'business').slice(0, 200)

  let center = await geocodeCity(city, state, apiKey)
  if (!center) center = { lat: 30.2672, lng: -97.7431 }

  const places = await searchNearby(center.lat, center.lng, radius, keyword, apiKey)

  const avgRating = places.length
    ? places.reduce((s, p) => s + p.rating, 0) / places.length
    : 0

  return {
    places,
    center,
    marketSummary: {
      competitorsNearby: places.length,
      avgRating: Math.round(avgRating * 10) / 10,
      totalReviews: places.reduce((s, p) => s + p.reviewCount, 0),
      priceLevelSpread: places.map((p) => p.priceLevel ?? 0).filter((n) => n > 0),
    },
  }
}
