import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "../../node_modules/leaflet-routing-machine"

interface RouteProps {
  map: L.Map | null
  destination: [number, number] | null
}

export function useRoutes({
  map,
  destination,
}: RouteProps) {
 
 
  const routingRef = useRef<L.Routing.Control | null>(null)

  const [isRouting, setIsRouting] = useState(false)

  //* ponto fixo da origem
  const origin: [number, number] = [-0.00406, -51.08518]
  // exemplo: Macapá

  useEffect(() => {
    if (!map) return

    //* remove rota anterior
    if (routingRef.current) {
      map.removeControl(routingRef.current)
      routingRef.current = null
    }

    //* só cria se tiver botão ativo
    if (!isRouting || !destination) return

    routingRef.current = L.Routing.control({
      waypoints: [
        L.latLng(origin[0], origin[1]),
        L.latLng(destination[0], destination[1]),
      ],

      lineOptions: {
        styles: [
          {
            color: "#2563eb",
            weight: 5,
          },
        ],
        extendToWaypoints: true,
        missingRouteTolerance: 0,
      },

      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,

      createMarker: (i, wp) => {
        return L.marker(wp.latLng, {
          icon: L.icon({
            iconUrl:
              i === 0
                ? "/origem.png"
                : "/destino.png",

            iconSize: [35, 35],
          }),
        })
      },
    }).addTo(map)

    return () => {
      if (routingRef.current) {
        map.removeControl(routingRef.current)
      }
    }
  }, [map, destination, isRouting])

  return {
    isRouting,
    setIsRouting,
  }
}