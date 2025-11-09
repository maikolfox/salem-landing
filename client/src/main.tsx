import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Ensure dark mode is not applied automatically
// This removes the 'dark' class if it exists on the document
if (document.documentElement.classList.contains('dark')) {
  document.documentElement.classList.remove('dark');
}

// Application simplifiée, débarrassée des éléments backend
createRoot(document.getElementById("root")!).render(<App />);
