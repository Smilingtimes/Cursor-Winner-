import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined

type Place = { name: string; lat: number; lng: number }
type Props = {
  center: { lat: number; lng: number }
  places: Place[]
  height?: string
}

export function GoogleMapEmbed({ center, places, height = '400px' }: Props) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey ?? '',
    id: 'localedge-google-maps',
  })

  if (!apiKey) {
    return (
      <div
        className="flex items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low text-sm text-on-surface-variant"
        style={{ height }}
      >
        Add VITE_GOOGLE_MAPS_API_KEY for live map embed
      </div>
    )
  }

  if (!isLoaded) {
    return <div className="animate-pulse rounded-xl bg-surface-container" style={{ height }} />
  }

  return (
    <div className="overflow-hidden rounded-xl border border-surface-variant" style={{ height }}>
      <GoogleMap mapContainerStyle={{ width: '100%', height }} center={center} zoom={13}>
        <Marker position={center} title="Your location" />
        {places.map((p, i) => (
          <Marker key={`${p.name}-${i}`} position={{ lat: p.lat, lng: p.lng }} title={p.name} />
        ))}
      </GoogleMap>
    </div>
  )
}
