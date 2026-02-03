import React from "react";

export default function StopPropogationToolbar() {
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
      <h3>Stop Propagation Events Toolbar</h3>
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
        <Button onClick={() => alert("Playing!")}>Play Movie</Button>
        <Button onClick={() => alert("Uploading!")}>Upload Image</Button>
      </div>
    </div>
  );
}
function Button({ onClick, children }) {
  return (
    <button
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}
