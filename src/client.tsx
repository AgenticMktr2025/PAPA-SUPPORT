import { StartClient } from "@tanstack/react-start";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createRouter } from "./router";
import "./styles/globals.css";

const router = createRouter();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StartClient router={router} />
  </StrictMode>
);
