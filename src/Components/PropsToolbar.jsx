export default function PropsToolbar() {
  return (
    <div
      style={{
        backgroundColor: "gray",
        padding: "10px",
        borderRadius: "5px",
        margin: "20px auto",
        width: "500px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <h3>Props Toolbar : </h3>
      <PlayButton movieName="Kiki's Delivery Service" />
      <UploadButton />
    </div>
  );
}
function UploadButton() {
  return <Button onClick={() => alert("Uploading!")}>Upload Image</Button>;
}
function PlayButton({ movieName }) {
  function handlePlayClick() {
    alert(`Playing ${movieName}!`);
  }

  return <Button onClick={handlePlayClick}>Play "{movieName}"</Button>;
}
function Button({ onClick, children }) {
  return (
    <button onClick={onClick} style={{ cursor: "pointer" }}>
      {children}
    </button>
  );
}
