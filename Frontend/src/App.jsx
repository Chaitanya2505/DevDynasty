import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/common/Navbar";
import Loader from "./components/common/Loader";

export default function App() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [appVisible, setAppVisible] = useState(false);

  return (
    <>
      {/* APP — always mounted, always painted */}
      <div
        className={`
          min-h-screen
          transition-opacity duration-700
          ${appVisible ? "opacity-100" : "opacity-0"}
        `}
      >
        <BrowserRouter>
          <Navbar />
          <AppRoutes />
        </BrowserRouter>
      </div>

      {/* LOADER — overlays app */}
      {loaderVisible && (
        <Loader
          onFinish={() => {
            // 1️⃣ Show app FIRST
            setAppVisible(true);

            // 2️⃣ Remove loader AFTER fade
            setTimeout(() => {
              setLoaderVisible(false);
            }, 750);
          }}
        />
      )}
    </>
  );
}
