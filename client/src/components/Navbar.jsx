import React, { useEffect, useState } from "react";
import {
  FaCloudSun,
  FaMoon,
  FaSun,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Navbar = ({ city, darkMode, setDarkMode }) => {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setDateTime(`${date} • ${time}`);
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
      .navbar{

        width:100%;

        display:flex;

        justify-content:space-between;

        align-items:center;

        padding:18px 30px;

        margin-bottom:25px;

        border-radius:22px;

        background:rgba(255,255,255,.15);

        backdrop-filter:blur(18px);

        border:1px solid rgba(255,255,255,.2);

        box-shadow:0 8px 25px rgba(0,0,0,.2);

        color:white;

      }

      .nav-left{

        display:flex;

        align-items:center;

        gap:15px;

      }

      .logo{

        width:55px;

        height:55px;

        border-radius:50%;

        display:flex;

        align-items:center;

        justify-content:center;

        background:rgba(255,255,255,.18);

        font-size:30px;

        color:#FFD54F;

      }

      .logo-text h2{

        font-size:24px;

      }

      .logo-text p{

        font-size:13px;

        opacity:.8;

      }

      .nav-center{

        text-align:center;

      }

      .city{

        display:flex;

        justify-content:center;

        align-items:center;

        gap:8px;

        margin-bottom:5px;

        font-size:18px;

      }

      .time{

        font-size:14px;

        opacity:.85;

      }

      .theme-btn{

        width:50px;

        height:50px;

        border:none;

        border-radius:50%;

        cursor:pointer;

        background:rgba(255,255,255,.15);

        color:white;

        display:flex;

        justify-content:center;

        align-items:center;

        font-size:22px;

        transition:.3s;

      }

      .theme-btn:hover{

        transform:rotate(20deg) scale(1.08);

        background:rgba(255,255,255,.25);

      }

      @media(max-width:900px){

        .navbar{

          flex-direction:column;

          gap:20px;

          text-align:center;

        }

      }

      @media(max-width:600px){

        .logo-text h2{

          font-size:20px;

        }

        .city{

          font-size:16px;

        }

      }

      `}</style>

      <nav className="navbar">

        <div className="nav-left">

          <div className="logo">
            <FaCloudSun />
          </div>

          <div className="logo-text">
            <h2>Weatherly</h2>
            <p>Live Weather Dashboard</p>
          </div>

        </div>

        <div className="nav-center">

          <div className="city">

            <FaMapMarkerAlt />

            {city || "Search a City"}

          </div>

          <div className="time">
            {dateTime}
          </div>

        </div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

      </nav>
    </>
  );
};

export default Navbar;