import { useEffect } from "react";

import L from "leaflet"
import "leaflet-routing-machine"
//import "../../node_modules/leaflet-routing-machine/dist/leaflet-routing-machine.css"
import { useMap } from "react-leaflet";


interface Props {
  origin: [number, number];
  destination: [number, number] | null;
  showRoute: boolean;
}

export default function RouteMachine({
  origin,
  destination,
  showRoute,
}: Props) {
  const map = useMap();

  useEffect(() => {
    if (!destination || !showRoute) return;


    const routingControl = new L.Routing.Control ({
      waypoints: [
        L.latLng(origin[0], origin[1]),
        L.latLng(destination[0], destination[1]),
      ],

      lineOptions: {styles:[
        {
          color: 'red',
          weight: 3,
        }
      ]},

      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,

      createMarker: () => null,
    }).addTo(map);

    return () => {
      map.removeControl(routingControl)
    }
  }, [map, origin, destination, showRoute])

  return null;
}