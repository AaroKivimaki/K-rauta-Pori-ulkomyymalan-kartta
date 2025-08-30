import React from "react"
import InteractiveMap from "./components/interactive_map.jsx"
import NavBar from "./components/navbar.jsx"

const App = () => {
  return (
    <>
      <NavBar />
      <div id="map">
        <InteractiveMap />
      </div>
    </>
  )
}

export default App
