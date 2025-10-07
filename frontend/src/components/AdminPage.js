import React, { useEffect, useState } from "react";
import { socket } from "../socket";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const AdminPage = () => {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    socket.on("drivers-update", setDrivers);
    return () => socket.off("drivers-update");
  }, []);

  return (
    <div>
      <h2>All Drivers Live Location</h2>
      <MapContainer center={[20, 78]} zoom={5} style={{ height: "100%", width: "100%" ,position: "fixed"}}>
        <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                
              />

              {/* Labels overlay */}
              <TileLayer
                url="https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
             
              />
        {drivers.map(driver => (
          <Marker
            key={driver.vehicleNumber}
            position={[driver.latitude, driver.longitude]}
            icon={customIcon}
          >
            <Popup>
              Vechile Number: {driver.vehicleNumber}
              <br />
              Last Updated: {new Date(driver.timestamp).toLocaleTimeString()}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default AdminPage;