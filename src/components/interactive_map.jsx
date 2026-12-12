import { useEffect } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { useState } from "react";
import ProductPopup from "./productPopup";

const InteractiveMap = () => {
  const [puut, setPuut] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/puut")
      .then((res) => res.json())
      .then((data) => {
        setPuut(data);
      });
  }, []);

  const markers = [
    {
      id: 1,
      title: "Höylätyt puutavarat",
      position: [61.4702073992548, 21.801276010799267],
      products: puut,
    },
    {
      id: 2,
      title: "Kestopuu runkopuut",
      position: [61.4702750830445, 21.80149975385052],
      products: [],
    },
    {
      id: 3,
      title: "Kestopuu laudat",
      position: [61.470318711259765, 21.801656508310835],
      products: [],
    },
    {
      id: 4,
      title: "Villat",
      position: [61.47042661412424, 21.801190663435285],
      products: [],
    },
  ];

  return (
    <MapContainer
      center={[61.470562, 21.801906]}
      zoom={17}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {markers.map((marker) => (
        <Marker key={marker.id} position={marker.position}>
          <ProductPopup title={marker.title} products={marker.products} />
        </Marker>
      ))}
    </MapContainer>
  );
};

export default InteractiveMap;
