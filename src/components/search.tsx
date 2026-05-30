import { useMemo, useState } from "react"
import Fuse from "fuse.js"
import type { FuseResult } from "fuse.js"
import * as turf from "@turf/turf"
import type { LocalProperties, MeuGeoJSON } from "../data/allData"
import ClearButton from "./clearButton"

import type {
  Feature,
  Geometry,
} from "geojson"

interface Props {
  data: MeuGeoJSON
  onSelect: (
    name: string,
    position: [number, number]
  ) => void
}

type LocalFeature = Feature<
  Geometry,
  LocalProperties
>


export default function SearchBox({
  data,
  onSelect
}: Props) {
  const [value, setValue] = useState("")
  const [suggestions, setSuggestions] = useState<
  FuseResult<LocalFeature>[]
  >([])

  const fuse = useMemo(() => {
    return new Fuse(data.features, {
      keys: ["properties.name"],
      threshold: 0.3
    })
  }, [data])

  //* busca pelas sugestões
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const text = e.target.value

    setValue(text)

    if (!text) {
      setSuggestions([])
      return
    }

    const results = fuse.search(text).slice(0,6)

    setSuggestions(results)
  }
  //* buscar resultado da busca pelo nome
  function handleSelect(feature: LocalFeature) {
    const name = feature.properties.name

    //* pega centro da geometria
    const center = turf.center(feature)

    const coords = center.geometry.coordinates

    const latlng: [number, number] = [
      coords[1],
      coords[0]
    ]
  
    setValue(name)

    setSuggestions([])

    onSelect(name, latlng)
    

  }
  //* resultado da busca
  function handleSearch() {
    if (!value.trim()) return

    const results = fuse.search(value)

    if (results.length === 0) {
      alert("Local não encontrado")
      return;
    }

    //* pega o primeiro resultado
    const firstResult = results[0].item

    handleSelect(firstResult)
    
  }  

  //* uso do enter
  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }
  //* Limpar tela e volta para o centro do mapa
  const handleClear = () => {
    setValue('')
    onSelect('',[-0.00406, -51.08518])
    setSuggestions([])
  }

  //* Rotas
 

  return (
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: 50,
        zIndex: 1000,
        background: '#bcd6d4',
        padding: '0.313rem',
        borderRadius: '8px',
        width: '20rem'
      }}
    >
      <div style={{ 
        display: "flex", 
        gap: "8px",       
        }}
        >
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Buscar local na UNIFAP..."
          style={{ 
            flex: 1, 
            borderRadius: '5px', 
            padding: '0.4rem'
          }}

        />

        {value && (
          <ClearButton onClear={handleClear} />
        )}

        <button 
          onClick={handleSearch}
          style={{
            padding: "8px 12px",
            cursor: "pointer"
          }}
        >
          Buscar
        </button>
      </div>


      {suggestions.length > 0 && (
        <ul
          style={{
            background:'white',
            listStyle: "none",
            padding: 0,
            marginTop: "10px",
            border: "1px solid #ccc",
            borderRadius:'8px'
          }}
        >
          {suggestions.map((result) => (
            <li
              key={result.item.properties.name}
              
              onClick={() =>
                handleSelect(result.item)
              }
              style={{
                padding: '0.5rem',
                cursor: "pointer",
                borderBottom: "1px solid #cecece"
              }}
            >
              {result.item.properties.name}
              
            </li>
          ))}
        </ul>
      )}

      
        
    </div>
  )
}