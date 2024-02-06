import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./style/App.scss";
import { useLocation } from "react-router-dom";
import PrivateMainPage from "./pages/PrivateMainPage";
import RoomMainPage from "./pages/RoomMainPage";

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RoomMainPage />} />
      <Route path="/private" element={<PrivateMainPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
