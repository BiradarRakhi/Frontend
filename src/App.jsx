import { useState } from 'react'
import './App.css'

import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Features from './component/Features'
import CTA from './component/CTA'



function App() {
  
  const [count, setCount] = useState(0)

  return (
    <>  
    <Navbar />
    <Hero />
    <Features />
    <CTA />
    </>
  )
}

export default App
