import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useState } from "react"

const InteractiveMap = () => {
  const [puut, setPuut] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/')
      .then(res => res.json())
      .then(data => {
        setPuut(data)
      })
  }, [])

  return (
    <MapContainer center={[61.470562, 21.801906]} zoom={17} scrollWheelZoom={true}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[61.4702073992548, 21.801276010799267]}>
        <Popup>
          <ul>
            {puut.map((puu) => (
              <li key={puu.id}>Puu: {puu.puun_koko}, Saldo: {puu.saldo}</li>
            ))}
          </ul>
        </Popup>
      </Marker>

      <Marker position={[61.4707, 21.8023]}>
        <Popup>
          Halli
        </Popup>
      </Marker>
      <Marker position={[61.4702750830445, 21.80149975385052]}>
        <Popup>
          Kestopuu 48x
        </Popup>
      </Marker>
      <Marker position={[61.470318711259765, 21.801656508310835]}>
        <Popup>
          Kestopuu 28x
        </Popup>
      </Marker>
      <Marker position={[61.47042661412424, 21.801190663435285]}>
        <Popup>
          Villa
        </Popup>
      </Marker>
      <Marker position={[61.470362299177836, 21.801001002626442]}>
        <Popup>
          Erikoisvilla
        </Popup>
      </Marker>
    </MapContainer>
  )
}

export default InteractiveMap
