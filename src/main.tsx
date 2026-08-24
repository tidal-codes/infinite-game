import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { GameStateProvider } from "./components/GameStateProvider";

createRoot(document.getElementById("root")!).render(
  <GameStateProvider>
    <App />
  </GameStateProvider>,
);
