import React from "react"
import TheMap from "./components/map.jsx"
import InteractiveMap from "./components/interactive_map.jsx"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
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
