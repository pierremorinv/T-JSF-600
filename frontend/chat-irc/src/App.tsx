import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./style/App.scss";
import Chat from "./components/chat-test/chat";
import Join from "./components/join-test/join";
import { useLocation } from "react-router-dom";
import Mainpage from "./pages/Main-page";
import PrivateMainPage from "./pages/Private-Main-page";

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/join" element={<Join />} />
      <Route path="/" element={<Mainpage />} />
      <Route path="/private" element={<PrivateMainPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
