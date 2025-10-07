import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faTaxi } from '@fortawesome/free-solid-svg-icons';
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
          
      <div className="big-text">
        WELCOME TO <br />PICKUP AND DROP<br />SERVICE
      </div>
      <div style={{ textAlign: "center", marginTop: "10rem" ,marginleft: "1rem"}}>
        <button
          className="btn btn-primary"
          style={{ marginRight: "2rem", padding: "1rem 5.15rem", fontSize: "1.2rem" }}
          onClick={() => navigate("/driver")}
        >
          Driver
        </button>
        <button
          className="btn btn-secondary"
          style={{ marginRight: "2rem", padding: "1rem 5rem", fontSize: "1.2rem" }}
          onClick={() => navigate("/admin")}
        >
          Admin
        </button>
      </div>
      <div className="logo-alpha">
        {/* Your logo here */}
         <FontAwesomeIcon icon={faTaxi} style={{ color: 'red' }} />
          <span id="icon-text">VTS</span>
      </div>
    </div>
  );
};

export default LandingPage;