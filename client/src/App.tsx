import { useState } from 'react'


import './App.css'
import InputData from './app/components/InputData/InputData.tsx'
import ColorButtons from './app/components/InputData/InputData.tsx'
import Filter from './app/components/startlocation/startlocation.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <InputData />
      {/* <ColorButtons /> */}
      <Filter/>
    </>
  )
}

export default App
