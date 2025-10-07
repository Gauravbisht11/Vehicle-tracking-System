import React, { useState, useEffect } from 'react';
//import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
//import { faArrowRight, faTaxi } from '@fortawesome/free-solid-svg-icons';
import GpsTracker from "./GpsTracker";
import { socket } from "./socket";
//const DRIVER_ID = Math.random().toString(36).substr(2, 9);

const Home = () => {
    // Ask for vehicle number before showing the rest
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleEntered, setVehicleEntered] = useState(false);

  // eslint-disable-next-line 
  const [gps, setGps] = useState(null);

  const [pickup, setPickup] = useState({
    Driver1: "",
    MobileNumber1: "",
    Starting: "",
    InitialKM: "",
    VehicleNumber: "",
    Purpose: ""
  });

  const [drop, setDrop] = useState({
    Driver2: "",
    MobileNumber2: "",
    VehicleNumber: "",
    Destination: "",
    FinalKM: "",
    Purpose: ""
  });

  const [traveller, setTraveller] = useState({
    TravellerName: "",
    TravellerContact: ""
  });

  const [showMessage, setShowMessage] = useState(false);
  const [touched, setTouched] = useState({}); // Track touched fields for error display
  const [hoveredBox, setHoveredBox] = useState(null); // "pickup" | "drop" | null
  //const [showMain, setShowMain] = useState(false); // Controls which page is shown


  

  // Sync VehicleNumber and Purpose from Pickup to Drop
  useEffect(() => {
    setDrop((prev) => ({
      ...prev,
      VehicleNumber: pickup.VehicleNumber,
      Purpose: pickup.Purpose
    }));
  }, [pickup.VehicleNumber, pickup.Purpose]);

// Send location to backend when it updates
 useEffect(() => {
  const interval = setInterval(() => {
    if (gps && vehicleNumber) {
      socket.emit("driver-location", {
        vehicleNumber,
        ...gps,
        timestamp: Date.now()
      });
    }
  }, 5000); // every 5 seconds
  return () => clearInterval(interval);
}, [gps, vehicleNumber]);

// Show popup for vehicle number
  if (!vehicleEntered) {
    return (
      <div style={{
        position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
        background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
      }}>
        <div style={{ background: "#fff", padding: 32, borderRadius: 8, minWidth: 300 }}>
          <h3>Enter Vehicle Number</h3>
          <input
            value={vehicleNumber}
            onChange={e => setVehicleNumber(e.target.value.toUpperCase())}
            placeholder="Vehicle Number"
            style={{ width: "100%", padding: 8, fontSize: 18, marginBottom: 16 }}
          />
          <button
            className="btn btn-primary"
            disabled={!vehicleNumber}
            onClick={() => setVehicleEntered(true)}
            style={{ width: "100%" }}
          >
            Start
          </button>
        </div>
      </div>
    );
  }





  // Validation helpers
  const isInvalid = {
    Driver1: !pickup.Driver1,
    MobileNumber1: !/^\d{10}$/.test(pickup.MobileNumber1),
    Starting: !pickup.Starting,
    InitialKM: pickup.InitialKM === "" || isNaN(Number(pickup.InitialKM)),
    VehicleNumber: !pickup.VehicleNumber,
    Purpose: !pickup.Purpose,
    Driver2: !drop.Driver2,
    MobileNumber2: !/^\d{10}$/.test(drop.MobileNumber2),
    Destination: !drop.Destination,
    FinalKM: drop.FinalKM === "" || isNaN(Number(drop.FinalKM)),
    TravellerName: !traveller.TravellerName,
    TravellerContact: !/^\d{10}$/.test(traveller.TravellerContact)
  };

  // Mark all fields as touched on submit
  const markAllTouched = () => {
    setTouched({
      Driver1: true,
      MobileNumber1: true,
      Starting: true,
      InitialKM: true,
      VehicleNumber: true,
      Purpose: true,
      Driver2: true,
      MobileNumber2: true,
      Destination: true,
      FinalKM: true,
      TravellerName: true,
      TravellerContact: true
    });
  };

  const handlePickupChange = (e) => {
    setPickup({ ...pickup, [e.target.name]: e.target.value });
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleDropChange = (e) => {
    setDrop({ ...drop, [e.target.name]: e.target.value });
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleTravellerChange = (e) => {
    setTraveller({ ...traveller, [e.target.name]: e.target.value });
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    markAllTouched();
    // If any field is invalid, do not submit
    if (Object.values(isInvalid).some(Boolean)) return;

    const dataToSend = {
      Driver1: pickup.Driver1,
      Driver2: drop.Driver2,
      MobileNumber1: pickup.MobileNumber1,
      MobileNumber2: drop.MobileNumber2,
      VehicleNumber: pickup.VehicleNumber,
      Starting: pickup.Starting,
      Destination: drop.Destination,
      InitialKM: Number(pickup.InitialKM),
      FinalKM: Number(drop.FinalKM),
      Total_distance: Number(drop.FinalKM) - Number(pickup.InitialKM),
      Purpose: pickup.Purpose,
      TravellerName: traveller.TravellerName,
      TravellerContact: traveller.TravellerContact
    };
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend)
      });
      if (res.ok) {
        setShowMessage(true);
        setPickup({
          Driver1: "",
          MobileNumber1: "",
          Starting: "",
          InitialKM: "",
          VehicleNumber: "",
          Purpose: ""
        });
        setDrop({
          Driver2: "",
          MobileNumber2: "",
          VehicleNumber: "",
          Destination: "",
          FinalKM: "",
          Purpose: ""
        });
        setTraveller({
          TravellerName: "",
          TravellerContact: ""
        });
        setTouched({});
        setTimeout(() => setShowMessage(false), 3000);
      } else {
        alert("Submission failed!");
      }
    } catch (err) {
      alert("Error submitting form!");
    }
  };


   // Send location to backend when it updates
 



 // removed  landing page 

  // Main content (Pickup/Drop and Traveller Details)
  return (
    <div style={{ background: "#fff" }}>

      {/* Page 1: Centered Pickup and Drop */}
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 200,
            justifyContent: "center",
            alignItems: "center",
            width: "100%"
          }}
        >
          {/* Pickup Box */}
          <div
            style={{
              flex: 1,
              maxWidth: 500,
              background: "#f8f9fa",
              padding: 40,
              borderRadius: 16,
              boxShadow: "0 2px 16px #0002",
              minHeight: 420,
              filter: hoveredBox === "drop" ? "blur(3px)" : "none",
              transition: "filter 0.3s"
            }}
            onMouseEnter={() => setHoveredBox("pickup")}
            onMouseLeave={() => setHoveredBox(null)}
          >
            <h3 className="text-center">Pickup</h3>
            <div className="mb-3">
              <label>Driver Name</label> 
              <input
                className="form-control"
                name="Driver1"
                value={pickup.Driver1}
                onChange={handlePickupChange}
                required
                style={touched.Driver1 && isInvalid.Driver1 ? { border: "1px solid red" } : {}}
              />
              {touched.Driver1 && isInvalid.Driver1 && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Mobile Number</label>
              <input
                className="form-control"
                name="MobileNumber1"
                value={pickup.MobileNumber1}
                onChange={handlePickupChange}
                maxLength={10}
                required
                style={touched.MobileNumber1 && isInvalid.MobileNumber1 ? { border: "1px solid red" } : {}}
              />
              {touched.MobileNumber1 && isInvalid.MobileNumber1 && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Starting Point</label>
              <input
                className="form-control"
                name="Starting"
                value={pickup.Starting}
                onChange={handlePickupChange}
                required
                style={touched.Starting && isInvalid.Starting ? { border: "1px solid red" } : {}}
              />
              {touched.Starting && isInvalid.Starting && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Initial Reading</label>
              <input
                className="form-control"
                type="number"
                name="InitialKM"
                value={pickup.InitialKM}
                onChange={handlePickupChange}
                required
                style={touched.InitialKM && isInvalid.InitialKM ? { border: "1px solid red" } : {}}
              />
              {touched.InitialKM && isInvalid.InitialKM && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Vehicle Number</label>
              <input
                className="form-control"
                name="VehicleNumber"
                value={pickup.VehicleNumber}
                onChange={handlePickupChange}
                required
                style={touched.VehicleNumber && isInvalid.VehicleNumber ? { border: "1px solid red" } : {}}
              />
              {touched.VehicleNumber && isInvalid.VehicleNumber && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Purpose</label>
              <textarea
                className="form-control"
                name="Purpose"
                value={pickup.Purpose}
                onChange={handlePickupChange}
                required
                rows={3}
                style={touched.Purpose && isInvalid.Purpose ? { border: "1px solid red", fontSize: "1.2rem" } : { fontSize: "1.2rem" }}
              />
              {touched.Purpose && isInvalid.Purpose && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
          </div>
          {/* Drop Box */}
          <div
            style={{
              flex: 1,
              maxWidth: 500,
              background: "#f8f9fa",
              padding: 40,
              borderRadius: 16,
              boxShadow: "0 2px 16px #0002",
              minHeight: 420,
              filter: hoveredBox === "pickup" ? "blur(3px)" : "none",
              transition: "filter 0.3s"
            }}
            onMouseEnter={() => setHoveredBox("drop")}
            onMouseLeave={() => setHoveredBox(null)}
          >
            <h3 className="text-center">Drop</h3>
            <div className="mb-3">
              <label>Driver Name</label>
              <input
                className="form-control"
                name="Driver2"
                value={drop.Driver2}
                onChange={handleDropChange}
                required
                style={touched.Driver2 && isInvalid.Driver2 ? { border: "1px solid red" } : {}}
              />
              {touched.Driver2 && isInvalid.Driver2 && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Mobile Number</label>
              <input
                className="form-control"
                name="MobileNumber2"
                value={drop.MobileNumber2}
                onChange={handleDropChange}
                maxLength={10}
                required
                style={touched.MobileNumber2 && isInvalid.MobileNumber2 ? { border: "1px solid red" } : {}}
              />
              {touched.MobileNumber2 && isInvalid.MobileNumber2 && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Destination</label>
              <input
                className="form-control"
                name="Destination"
                value={drop.Destination}
                onChange={handleDropChange}
                required
                style={touched.Destination && isInvalid.Destination ? { border: "1px solid red" } : {}}
              />
              {touched.Destination && isInvalid.Destination && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Final Reading</label>
              <input
                className="form-control"
                type="number"
                name="FinalKM"
                value={drop.FinalKM}
                onChange={handleDropChange}
                required
                style={touched.FinalKM && isInvalid.FinalKM ? { border: "1px solid red" } : {}}
              />
              {touched.FinalKM && isInvalid.FinalKM && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Vehicle Number</label>
              <input
                className="form-control"
                name="VehicleNumber"
                value={drop.VehicleNumber}
                readOnly
              />
            </div>
            <div className="mb-3">
              <label>Purpose</label>
              <textarea
                className="form-control"
                name="Purpose"
                value={drop.Purpose}
                readOnly
                rows={3}
                style={{ fontSize: "1.2rem" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Page 2: Centered Traveller Details */}
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

{/* GPS part  */}
{/*   */}
        <GpsTracker onLocation={setGps} />


 </div>




        <form onSubmit={handleSubmit} style={{ width: "100%", display: "flex", justifyContent: "center", marginTop: "-63rem" }}>
          <div
            style={{
              background: "#f8f9fa",
              padding: 32,
              borderRadius: 16,
              boxShadow: "0 2px 16px #0002",
              minHeight: 180,
              maxWidth: 400,
              width: "100%",
             
            }}
          >
            <h3 className="text-center">Traveller Details</h3>
            <div className="mb-3">
              <label>Traveller Name</label>
              <input
                className="form-control"
                name="TravellerName"
                value={traveller.TravellerName}
                onChange={handleTravellerChange}
                required
                style={touched.TravellerName && isInvalid.TravellerName ? { border: "1px solid red" } : {}}
              />
              {touched.TravellerName && isInvalid.TravellerName && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="mb-3">
              <label>Traveller Contact</label>
              <input
                className="form-control"
                name="TravellerContact"
                value={traveller.TravellerContact}
                onChange={handleTravellerChange}
                maxLength={10}
                required
                style={touched.TravellerContact && isInvalid.TravellerContact ? { border: "1px solid red" } : {}}
              />
              {touched.TravellerContact && isInvalid.TravellerContact && (
                <span style={{ color: "red", fontSize: "0.9em", marginLeft: 8 }}>Complete this field</span>
              )}
            </div>
            <div className="d-grid">
              <button className="btn btn-primary" type="submit">
                Submit
              </button>
            </div>
            {showMessage && (
              <div style={{ marginTop: "10px", color: "green", fontWeight: "bold" }}>
                Submitted Successfully!
              </div>
            )}
          </div>
        </form>
     
    </div>
  );
};

export default Home;
