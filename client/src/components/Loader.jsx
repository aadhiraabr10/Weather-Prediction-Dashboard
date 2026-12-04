import React from "react";

const Loader = () => {
  const spinner = {
    width: "70px",
    height: "70px",
    border: "8px solid rgba(255,255,255,.3)",
    borderTop: "8px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  return (
    <>
      <style>{`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
      `}</style>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px",
          color: "white",
        }}
      >
        <div style={spinner}></div>

        <h3 style={{ marginTop: "20px" }}>
          Fetching Weather...
        </h3>
      </div>
    </>
  );
};

export default Loader;