import "./App.css";
import RespondingToolbar from "./Components/RespondingToolbar";
import PropsToolbar from "./Components/PropsToolbar";
import PropogateEventsToolbar from "./Components/PropogateEventsToolbar";
import StopPropogationToolbar from "./Components/StopPropogationToolbar";
import SignUpReloadPage from "./Components/SignUpReloadPage";
import SignUpPreventReloadPage from "./Components/SignUpPreventReloadPage";
import LightSwitch from "./Components/LightSwitch";
function App() {
  return (
    <>
      <h1 style={{ color: "white" }}>Responding To Events</h1>
      <RespondingToolbar />
      <PropsToolbar />
      <PropogateEventsToolbar />
      <StopPropogationToolbar />
      <SignUpReloadPage />
      <SignUpPreventReloadPage />
      <LightSwitch />
    </>
  );
}

export default App;
