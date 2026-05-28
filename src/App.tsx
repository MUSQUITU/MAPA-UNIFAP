import './App.css'
import { MyMap } from './components/myMap'
import SearchBox from './components/search'
import { allDataMap } from './data/allData'

import { useState } from 'react';


export default function App() {

  const [position, setPosition] =
    useState<[number, number] | null>(null);

  const [name, setName] = useState("");

  function handleSelect(
    name: string,
    position: [number, number]
  ) {
    setName(name);
    setPosition(position);
  }
  return (
    <div >
      <SearchBox
        data={allDataMap}
        onSelect={handleSelect}
      />

      <MyMap 
      position={position}
      name={name}
      />
    </div>
      
    
  )
}

