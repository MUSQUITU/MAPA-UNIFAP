import { useEffect } from "react"
import { useMap } from "react-leaflet"

export default function ZoomMap(
  { position }: { position: [number, number] | null }  ) {
 const map = useMap()


 useEffect(() => {
  //const center: [number, number] = [-0.00406, -51.08518]

  if (position) {
      map.flyTo(position, 18, {
        duration: 1,
      }) 
    }
    
  }, [position, map])
 
  return null

}
