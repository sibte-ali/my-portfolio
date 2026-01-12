import { useState } from 'react'
import './App.css'
import Portfolio from './Component/Portfolio'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Portfolio/>
    </>
  )
}

export default App
