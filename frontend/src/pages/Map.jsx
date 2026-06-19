import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Map() {
  return (
    <div>
      <h1>Carte Topographique</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "14px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        }}
      >
        <MapContainer
          center={[34.0331, -5.0003]}
          zoom={13}
          style={{
            height: "600px",
            width: "100%",
            borderRadius: "10px",
          }}
        >
          <TileLayer
            attribution="OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={[34.0331, -5.0003]}>
            <Popup>
              Fès - Point Topographique
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

export default Map;