import React from "react";

export default function PropogateEventsToolbar() {
  return (
    <div
      style={{
        backgroundColor: "darkgray",
        padding: "10px",
        borderRadius: "5px",
        margin: "20px auto",
        width: "500px",
      }}
      onClick={() => {
        alert("Toolbar Clicked!");
      }}
    >
      <h3>Propagating Events Toolbar</h3>
      <div
        className="bar"
        style={{
          backgroundColor: "ThreeDHighlight",
          padding: "10px",
          borderRadius: "5px",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        <button style={{ cursor: "pointer" }} onClick={() => alert("Playing")}>
          Play Movie
        </button>
        <button
          style={{ cursor: "pointer" }}
          onClick={() => alert("Uploading!")}
        >
          Upload Movie
        </button>
      </div>
    </div>
  );
}
