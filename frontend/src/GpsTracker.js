import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png", // Replace with your icon if desired
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const GpsTracker = ({ onLocation }) => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let watchId;
    if ("geolocation" in navigator) {
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const coords = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            timestamp: pos.timestamp,
          };
          setLocation(coords);
          setError("");
          if (onLocation) onLocation(coords);
        },
        (err) => {
          setError("Unable to retrieve your location.");
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [onLocation]);

  return (
    <div style={{ margin: "16px 0", width: "100%" }}>
      <h4>Live GPS Tracking</h4>
      {location && (
        <>
          <div style={{ marginTop: 8 }}>
            <strong>Latitude:</strong> {location.latitude.toFixed(8)} <br />
            <strong>Longitude:</strong> {location.longitude.toFixed(8)} <br />
            <strong>Accuracy:</strong> {location.accuracy} meters <br />
            <strong>Last Updated:</strong> {new Date(location.timestamp).toLocaleTimeString()}
          </div>
          <div style={{ height: "350px", width: "100%", marginTop: 16 }}>
            <MapContainer
              center={[location.latitude.toFixed(8), location.longitude.toFixed(8)]}
              zoom={18}
              style={{ height: "55vh", width: "88vw", position: "relative",borderRadius: "23px",marginLeft: "5rem" }}
            >
              {/* Satellite imagery */}
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                
              />
              <Circle
                center={[location.latitude, location.longitude]}
                radius={location.accuracy} // in meters
                pathOptions={{ color: 'blue', fillOpacity: 0.2 }}
              />


              {/* Labels overlay */}
              <TileLayer
                url="https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                
              />

              <Marker position={[location.latitude.toFixed(8), location.longitude.toFixed(8)]} icon={customIcon}>
                <Popup>Your Current Location</Popup>
              </Marker>
            </MapContainer>

          </div>
        </>
      )}
      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default GpsTracker;