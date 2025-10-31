import React, { useState } from "react";
import Header from "./components/Header";
import InfoModal from "./components/InfoModal";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import "./styles/global.scss";
import sahaImg from "./assets/SAHA.webp"; // фон через импорт

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${sahaImg})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        width: "100%",
        minHeight: "100vh",
      }}
    >
      <Header onInfoClick={() => setIsModalOpen(true)} />

      <main className="mainContent">
        <Gallery />
      </main>

      <Footer />

      {isModalOpen && <InfoModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

export default App;
