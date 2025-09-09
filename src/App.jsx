import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Testimonial from './components/Testimonial'
import Hero from './components/Hero'

function App() {
return <div>
  <Navbar />
  <Testimonial />
  <Footer />
  <Hero />
</div>
}



export default App
