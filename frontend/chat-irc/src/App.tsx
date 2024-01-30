import React from "react";
import "./style/App.scss";
import ChatBox from "./components/ChatBox";
import SideBar from "./components/SideBar";
import InterfaceMessage from "./components/InterfaceMessage";

import MessageBox from "./components/MessageBox";
import MainMessage from "./components/MainMessage";

const App = () => {
  return (
    <div className="app">
      <SideBar></SideBar>
      <div className="message-section">
        {/* <ChatBox></ChatBox> */}
        <InterfaceMessage></InterfaceMessage>
        <MainMessage></MainMessage>
        <MessageBox></MessageBox>
      </div>
    </div>
  );
};

export default App;
