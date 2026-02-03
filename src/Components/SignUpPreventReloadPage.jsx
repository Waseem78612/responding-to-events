import React from "react";

export default function SignUpPreventReloadPage() {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "10px",
        width: "500px",
        backgroundColor: "gray",
        borderRadius: "10px",
        margin: "20px auto",
      }}
    >
      <h3>Prevent default behaviour form submission</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Submitting!");
        }}
      >
        <input />
        <button>Send</button>
      </form>
    </div>
  );
}
