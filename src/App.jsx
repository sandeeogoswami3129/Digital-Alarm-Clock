import { useState } from 'react'
import './App.css'
import DigitalClock from './components/DigitalClock'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <DigitalClock/>
    <Footer />
    </>
  )
}

export default App
