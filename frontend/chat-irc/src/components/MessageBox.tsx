import React from "react";

interface MessageBoxProps {
  sendMessage: (event: React.FormEvent) => void;
  message: string;
  setMessage: (message: string) => void;
}

const MessageBox  : React.FC<MessageBoxProps>= ({sendMessage,message,setMessage}) => {
  return (
    <div className="message-box-content">
      <form onSubmit={e => sendMessage(e)}>
        <input
          placeholder="ecrivez votre message ici"
          className="message-content"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        ></input>
        <button className="message-button" type="submit">☑️</button>
      </form>
    </div>
  );
};

export default MessageBox;
