import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./LandingPage";
import Home from "./Home";
import LoginPage from "./components/LoginPage";
import AdminPage from "./components/AdminPage";
import DriverPage from "./components/DriverPage";

const App = () => {
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/driver" element={<Home/>} />
        <Route
          path="/admin"
          element={
            adminLoggedIn ? (
              <AdminPage />
            ) : (
              <LoginPage onLogin={() => setAdminLoggedIn(true)} />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

