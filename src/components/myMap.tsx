import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import  { Icon } from "leaflet";
import 'leaflet/dist/leaflet.css'
import './myMap.css'
import iconPin from '../assets/icons/pin.png'
import ZoomMap from './zoomMap';


interface Props {
  position: [number, number] | null
  name: string
}

//! | null  

const icon =  new Icon({
  iconUrl: iconPin,
  shadowUrl:
   "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [32, 35],
  iconAnchor: [12, 41]
})


export function MyMap({position, name}: Props) {

  const center: [number, number] = [-0.00406, -51.08518]

  const isCenter =
  position?.[0] === center[0] &&
  position?.[1] === center[1]

  return (
  <MapContainer 
    zoom={16.4} 
    center= {center} 
    scrollWheelZoom={'center'}
    >
     
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
      />
     

      {position && !isCenter &&(
        <Marker 
          position={position} 
          icon={icon}
          >
          <Popup>{name}</Popup>
        </Marker>
      )}


      <ZoomMap position={position}/>


    </MapContainer>
    
  )
}