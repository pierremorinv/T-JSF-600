import React from "react";
import { Message } from "../pages/Main-page";


interface MainMessageProps {
  messages: Message[];
}



const MainMessage: React.FC<MainMessageProps> = ({ messages}) => {
  return (
    <div className="main-message-container">
    {messages.map((message, index) => (
      <div className="main-message-content" key={index}>
        <p>{message.user}</p>
        <p>{message.text}</p>
      </div>
    ))}
  </div>
  );
};

export default MainMessage;
