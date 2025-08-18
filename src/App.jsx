import React from "react"
import TheMap from "./components/map.jsx"
import InteractiveMap from "./components/interactive_map.jsx"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import NavBar from "./components/navbar.jsx"

const App = () => {
  return (
    <>
      <div id="map">
        <InteractiveMap />
      </div>
      <NavBar />
    </>
  )
}

export default App
