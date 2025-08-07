import React from "react"
import TheMap from "./components/map.jsx"
import InteractiveMap from "./components/interactive_map.jsx"

const App = () => {
  return (
    <>
      <div id="map">
        <InteractiveMap />
      </div>
    </>
  )
}

export default App
