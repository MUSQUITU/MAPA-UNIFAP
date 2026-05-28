import { useState } from 'react'
import { useMap } from 'react-leaflet'
import * as turf from '@turf/turf'
import Fuse from 'fuse.js'
import { marker } from 'leaflet'

interface Props {
  data: any
}

export default function SearchBox({ data }: Props) {
  const [query, setQuery] = useState('')
  const [sugestoes, setSugestoes] = useState<typeof data[]>([]);
  const map = useMap()

  

  function handleSearch(value: string) {
    setQuery(value)

    if (!value.trim()) {
      setSugestoes(data);
      return;
    }
    
    const fuse = new Fuse(data.features, {
      keys: ['properties.name'],
      threshold: 0.3,
    })

    const resultFuse = fuse.search(value)
    const items = resultFuse.map(result => result.item)

    const encontrado = items.find((feature: any) =>
      feature.properties.name
        .toLowerCase()
        .includes(query.toLowerCase()),
    ) 
    const coord = encontrado.find()
  

    setSugestoes(items)
    const center = turf.center(feature)

    const [lng, lat] = center.geometry.coordinates
    map.flyTo([lat, lng], 18)
    marker([lat, lng]).addTo(map)
  }

  return (
    <div>
      <div
      style={{
        maxWidth: '30rem',
        margin: '1rem auto',
        padding:' 1rem',
        display: 'flex',
        alignItems:'center',
        gridTemplateColumns:'352px 1fr',
        gap: '2rem',
        
        position: 'relative',
        zIndex: 1000,
        background: 'green',
        borderRadius: '8px'
      }}
    >
        <input
        type="text"
        placeholder="Buscar local..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={ handleSearch}>
        Buscar
      </button>
     
      
    </div>

      <div>
        <ul
        style={{
          maxWidth: '30rem',
          margin: '1rem auto',
          padding:' 0',
          display: 'flex',
          alignItems:'center',
          gap: '2rem',
          listStyle: "none",
          
          position: 'relative',
          zIndex: 1000,
          background: 'white',
          borderRadius: '8px'
        }}
      >
        {sugestoes.map((item) => (
          <li
            key={item.query}
            style={{
              listStyle: "none",
              padding: "8px",
              borderBottom: "1px solid #eee",
              cursor: "pointer",
            }}
          >
            {item.properties.name}
          </li>
        ))}
      </ul>
      </div>
    

    </div>
    
    
  )
}