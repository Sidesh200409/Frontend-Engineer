import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./lazy/App";

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
