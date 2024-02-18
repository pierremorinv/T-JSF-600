import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./style/App.scss";
import PrivateMainPage from "./pages/PrivateMainPage";
import RoomMainPage from "./pages/RoomMainPage";
import HomePage from "./pages/HomePage";
import Commands from "./pages/Commands";

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/room" element={<RoomMainPage />} />
      <Route path="/private" element={<PrivateMainPage />} />
      <Route path="/commands" element={<Commands />} />
    </Routes>
  </BrowserRouter>
);

export default App;
