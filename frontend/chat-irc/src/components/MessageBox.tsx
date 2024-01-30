import React from "react";

const MessageBox = () => {
  return (
    <div className="message-box-content">
      <input
        placeholder="ecrivez votre message ici"
        className="message-content"
      ></input>
      <button className="message-button">☑️</button>
    </div>
  );
};

export default MessageBox;
