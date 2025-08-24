import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { HeroUIProvider } from "@heroui/react";
import AuthProvider from "./context/authContext.jsx";
import CounterProvider from "./context/counterContext.jsx";
import AuthContextProvider from "./context/authContext.jsx";
import { Toaster } from "react-hot-toast";


createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HeroUIProvider>
      <AuthProvider>
        <CounterProvider>
 <Toaster position="top-right"/>
  <AuthContextProvider >
     <App />
  </AuthContextProvider>
        </CounterProvider>
      </AuthProvider>
    </HeroUIProvider>
  </React.StrictMode>
);
