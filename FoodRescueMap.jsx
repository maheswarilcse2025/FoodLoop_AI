import React from "react";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const locations = [
  {
    name: "Food Donor - CIT",
    position: [13.0448, 80.1805],
    type: "Restaurant",
    meals: 150,
  },
  {
    name: "Anbu Illam NGO",
    position: [13.0827, 80.2707],
    type: "NGO",
    meals: 200,
  },
  {
    name: "Hope Meals Network",
    position: [13.0674, 80.2376],
    type: "NGO",
    meals: 100,
  },
];

export default function FoodRescueMap() {
  return (
    <div style={{
      height: "520px",
      borderRadius: "20px",
      overflow: "hidden",
      border: "2px solid #b9efa9",
      boxShadow: "0 10px 40px #173e2b30"
    }}>
      <MapContainer
        center={[13.05, 80.24]}
        zoom={12}
        style={{ height: "520px", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((place, index) => (
          <Marker key={index} position={place.position}>
            <Popup>
              <h3>{place.name}</h3>
              <p>{place.type}</p>
              <b>{place.meals} meal portions</b>
            </Popup>
          </Marker>
        ))}

        <Polyline
          positions={[
            locations[0].position,
            locations[1].position,
            locations[2].position,
          ]}
          pathOptions={{
            color: "#22a65a",
            weight: 5,
            dashArray: "10 10",
          }}
        />
      </MapContainer>
    </div>
  );
}