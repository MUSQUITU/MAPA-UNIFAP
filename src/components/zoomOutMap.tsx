import { useEffect } from "react"
import { useMap } from "react-leaflet"

export default function ZoomOutMap(
  { position }: { position: [number, number] | null }  ) {
 const map = useMap()


 useEffect(() => {
  const center: [number, number] = [-0.00406, -51.08518]
  
    if (position === center) {
      map.flyTo(position, 16, {
        duration: 1,
      }) 
       console.log('aqui')
    }
    
  }, [position, map])
  return null

}
