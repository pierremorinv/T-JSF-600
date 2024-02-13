import React, { useState } from "react";

const Commands: React.FC = () => {
  const [command, setCommand] = useState("");

  const handleCommand = () => {
    const commandParts = command.split(" ");
    const mainCommand = commandParts[0];
    const argument = commandParts.slice(1).join(" ");

    switch (mainCommand) {
      case "/nick":
        alert(`Change nickname to ${argument}`);
        break;
      case "/list":
        alert(`List channels with ${argument}`);
        break;
      case "/create":
        alert(`Create channel ${argument}`);
        break;
      case "/delete":
        alert(`Delete channel ${argument}`);
        break;
      case "/join":
        alert(`Join channel ${argument}`);
        break;
      case "/quit":
        alert(`Quit channel ${argument}`);
        break;
      case "/users":
        alert(`List users`);
        break;
      case "/msg":
        const [nickname, message] = argument.split(" ");
        alert(`Send private message to ${nickname}: ${message}`);
        break;
      default:
        alert(`Send message: ${command}`);
        break;
    }

    setCommand("");
  };

  return (
    <div>
      <input
        type="text"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
      />
      <button onClick={handleCommand}>Send command</button>
    </div>
  );
};

export default Commands;
