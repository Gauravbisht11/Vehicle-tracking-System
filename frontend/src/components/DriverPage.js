import React, { useEffect, useState } from "react";
import { socket } from "../socket";
import GpsTracker from "../GpsTracker";

const DRIVER_ID = Math.random().toString(36).substr(2, 9); // Or use login/user id

const DriverPage = () => {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    if (location) {
      socket.emit("driver-location", { driverId: DRIVER_ID, ...location });
    }
  }, [location]);

  return (
    <div>
      <h2>Driver Live Location</h2>
      <GpsTracker onLocation={setLocation} />
    </div>
  );
};

export default DriverPage;