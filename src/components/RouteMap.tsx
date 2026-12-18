import { useEffect, useRef } from 'react'

import { DESTINATIONS } from '../data'

const COORDS: Record<string, [number, number]> = {
  kabul: [34.5553, 69.2075],
  bamiyan: [34.8217, 67.8275],
  herat: [34.3529, 62.204],
  mazar: [36.709, 67.1109],
  panjshir: [35.3333, 69.6667],
  'band-e-amir': [34.85, 67.25],
  wakhan: [37.0, 72.5],
}

function clearContainer(el: HTMLDivElement) {
  if ((el as any)._leaflet_id) {
    delete (el as any)._leaflet_id
  }
  el.innerHTML = ''
}

export function RouteMap() {
  const ref = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    let cancelled = false

    const build = () => {
      if (cancelled || !ref.current) return
      const L = (window as any).L
      if (!L) return

      // Tear down any previous instance before (re)initialising.
      if (mapRef.current) {
        try { mapRef.current.remove() } catch { /* ignore */ }
        mapRef.current = null
      }
      clearContainer(ref.current)

      let map: any = null
      try {
        map = L.map(ref.current).setView([34.8, 67.5], 6)
      } catch (e) {
        // Container still marked as initialised (HMR/StrictMode): force-clear and retry once.
        clearContainer(ref.current)
        try {
          map = L.map(ref.current).setView([34.8, 67.5], 6)
        } catch (e2) {
          console.warn('RouteMap init skipped:', e2)
          return
        }
      }
      if (cancelled) {
        try { map.remove() } catch { /* ignore */ }
        return
      }
      mapRef.current = map

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map)

      DESTINATIONS.forEach((d) => {
        const c = COORDS[d.slug]
        if (!c) return
        const marker = L.marker(c).addTo(map)
        marker.bindPopup(
          `<strong>${d.name}</strong><br/>${d.region}<br/><a href="/destinations/${d.slug}">Open destination</a>`,
        )
      })

      const classic = ['kabul', 'bamiyan', 'herat', 'mazar']
        .map((s) => COORDS[s])
        .filter(Boolean) as [number, number][]
      L.polyline(classic, { color: '#c45a2a', weight: 3 }).addTo(map)
    }

    if ((window as any).L) {
      build()
    } else {
      if (!document.querySelector('link[data-leaflet-css]')) {
        const css = document.createElement('link')
        css.rel = 'stylesheet'
        css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        css.setAttribute('data-leaflet-css', '1')
        document.head.appendChild(css)
      }
      if (!document.querySelector('script[data-leaflet-js]')) {
        const script = document.createElement('script')
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
        script.setAttribute('data-leaflet-js', '1')
        script.onload = build
        document.head.appendChild(script)
      } else {
        // Script already injected; wait for it to finish loading.
        const existing = document.querySelector('script[data-leaflet-js]') as HTMLScriptElement
        if ((window as any).L) build()
        else existing.addEventListener('load', build, { once: true })
      }
    }

    return () => {
      cancelled = true
      if (mapRef.current) {
        try { mapRef.current.remove() } catch { /* ignore */ }
        mapRef.current = null
      }
      if (ref.current) clearContainer(ref.current)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="h-[480px] w-full rounded-[var(--radius-md)] border border-line bg-sand"
      aria-label="Interactive map of Afghanistan destinations"
    />
  )
}