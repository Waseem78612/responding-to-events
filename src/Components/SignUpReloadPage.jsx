import React from "react";

export default function SignUpReloadPage() {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "10px",
        width: "500px",
        backgroundColor: "gray",
        borderRadius: "10px",
        margin: "auto",
      }}
    >
      <h3>Default behavior reload the page on form submission</h3>
      <form onSubmit={() => alert("Submitting!")}>
        <input />
        <button>Send</button>
      </form>
    </div>
  );
}
