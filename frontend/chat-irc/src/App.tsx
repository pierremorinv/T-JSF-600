import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./style/App.scss";
import Chat from "./components/chat-test/chat";
import Join from './components/join-test/join';
import { useLocation } from 'react-router-dom';


const App: React.FC = () => (
	<BrowserRouter>
		<Routes>
			<Route path="/chat" element={<Chat />} />
			<Route path="/join" element={<Join />} />
		</Routes>
	</BrowserRouter>
);



export default App;
