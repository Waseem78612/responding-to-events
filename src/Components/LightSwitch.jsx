import { useCallback } from "react";

export default function LightSwitch() {
  const handleClick = useCallback(function handleClick() {
    let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === "black") {
      bodyStyle.backgroundColor = "white";
    } else {
      bodyStyle.backgroundColor = "black";
    }
  }, []);

  return (
    <button
      onClick={handleClick}
      style={{
        padding: "14px 32px",
        fontSize: "16px",
        fontWeight: "600",
        color: "#ffffff",
        background: "gray",
        border: "none",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "all 0.3s ease",

        letterSpacing: "0.5px",
        position: "relative",
        overflow: "hidden",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      Change Body Color
    </button>
  );
}
