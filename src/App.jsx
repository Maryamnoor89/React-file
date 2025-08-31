import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from './Hero.jsx'


function App() {
  const [a, seta] = useState("Maryam")
  function name(){
    seta("ZZZ")
  }
  return (
      <div className="container"> 
     
      <h1>React App</h1>
      <h2>Know interesting facts:</h2> 
      <p>Birds are among the most fascinating subjects for photography because of their vibrant colors, delicate features, and graceful movements. Capturing them through a camera requires patience and timing, since many species are quick and easily startled. Photographers often use long zoom lenses to get close-up shots without disturbing the bird’s natural behavior. A fast shutter speed is important for freezing the motion of wings in flight, while a wider aperture helps blur the background and highlight the bird as the subject.

      Bird photography isn’t just about taking beautiful pictures; it also helps document species, behaviors, and migration patterns. Cameras become a tool for both art and science, allowing us to appreciate birds in their natural habitats and preserve those moments for study and inspiration.</p>
      <img src="imgimg.jpg" alt="" />
      <img src="ccimage.jpeg" alt="" />
      <Hero/>
      <h3 style={{
        color: "red",
        backgroundColor:"pink",
        fontWeight: "bold",
        fontSize: 50,
        }}>Anything</h3>    
        <button onClick={name}>Click me</button>
        <h1>Name: {a}</h1>  
      
    </div>
  )
}

export default App
