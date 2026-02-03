import React from "react";

export default function RespondingToolbar() {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        backgroundColor: "gray",
        padding: "10px",
        borderRadius: "5px",
        width: "300px",
        margin: "0 auto",
      }}
    >
      <AlertButton message="Playing!">Play Movie</AlertButton>
      <AlertButton message="Uploading!">Upload Image</AlertButton>
    </div>
  );
}
function AlertButton({ message, children }) {
  return (
    <button style={{ cursor: "pointer" }} onClick={() => alert(message)}>
      {children}
    </button>
  );
}
