import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function GpsMap({ positions }) {
  if (!positions || positions.length === 0) {
    return <div className="p-4 bg-gray-100 rounded text-center">Aucune position GPS.</div>;
  }

  const validPositions = positions.filter(
    (position) =>
      position.latitude !== null &&
      position.latitude !== undefined &&
      position.longitude !== null &&
      position.longitude !== undefined &&
      !isNaN(position.latitude) &&
      !isNaN(position.longitude)
  );

  if (validPositions.length === 0) {
    return <div className="p-4 bg-gray-100 rounded text-center">Aucune position GPS valide.</div>;
  }

  const coordinates = validPositions.map((position) => [
    Number(position.latitude),
    Number(position.longitude),
  ]);

  const center = coordinates[0];

  return (
    <MapContainer center={center} zoom={7} style={{ height: "500px", width: "100%" }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={coordinates} color="blue" />
      {validPositions.map((position, index) => (
        <Marker
          key={position.name || index}
          position={[Number(position.latitude), Number(position.longitude)]}
        >
          <Popup>
            <div>
              <strong>Localisation :</strong> {position.location || "Non renseignée"}<br />
              <strong>Date :</strong> {position.timestamp || "Non renseignée"}<br />
              <strong>Latitude :</strong> {position.latitude}<br />
              <strong>Longitude :</strong> {position.longitude}<br />
              <strong>Type :</strong> {position.type_of_update || "Non renseigné"}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default GpsMap;