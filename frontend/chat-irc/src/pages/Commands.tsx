import React, { useState } from "react";
import SocketService from "../services/Socket-service";

let socketServiceInstance = SocketService.getInstanceIO();

const CommandsPage: React.FC = () => {
  const [command, setCommand] = useState<string>("");
  const [output, setOutput] = useState<string>("");

  const handleCommand = () => {
    const commandParts = command.split(" ");
    const mainCommand = commandParts[0];
    const argument = commandParts.slice(1).join(" ");

    switch (mainCommand) {
      case "/nick":
        socketServiceInstance.joinChat(argument, (error: string) => {
          if (error) {
            setOutput(`Error: ${error}`);
          } else {
            setOutput(`Nickname set to ${argument}`);
          }
        });
        break;
      case "/list":
        socketServiceInstance.listenRooms((rooms: any) => {
          setOutput(`Rooms: ${rooms.join(", ")}`);
        });
        break;
      case "/create":
        socketServiceInstance.joinGroupChat(
          argument,
          argument,
          (error: string) => {
            if (error) {
              setOutput(`Error: ${error}`);
            } else {
              setOutput(`Room ${argument} created`);
            }
          }
        );
        break;
      case "/delete":
        socketServiceInstance.deleteRoom(argument, (error: any) => {
          if (error) {
            setOutput(`Error: ${error}`);
          } else {
            setOutput(`Room ${argument} deleted`);
          }
        });

        break;
      case "/join":
        socketServiceInstance.joinGroupChat(
          argument,
          argument,
          (error: string) => {
            if (error) {
              setOutput(`Error: ${error}`);
            } else {
              setOutput(`Joined room ${argument}`);
            }
          }
        );
        break;
      case "/quit":
        socketServiceInstance.closeInstanceIO();
        setOutput("Quit chat");
        break;
      case "/users":
        socketServiceInstance.listenUsersActive((users: any) => {
          setOutput(`Users: ${users.join(", ")}`);
        });
        break;
      case "/msg":
        const [recipient, message] = argument.split(" ");
        socketServiceInstance.sendPrivateMessage(
          message,
          recipient,
          (error: any, message: any) => {
            if (error) {
              setOutput(`Error: ${error}`);
            } else {
              setOutput(`Sent private message to ${recipient}`);
            }
          }
        );
        break;
      default:
        setOutput(`Unknown command: ${mainCommand}`);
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
      <p>{output}</p>
    </div>
  );
};

export default CommandsPage;
