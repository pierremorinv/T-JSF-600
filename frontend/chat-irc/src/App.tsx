import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./style/App.scss";
import PrivateMainPage from "./pages/PrivateMainPage";
import RoomMainPage from "./pages/RoomMainPage";
import HomePage from "./pages/HomePage";

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/room" element={<RoomMainPage />} />
      <Route path="/private" element={<PrivateMainPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
