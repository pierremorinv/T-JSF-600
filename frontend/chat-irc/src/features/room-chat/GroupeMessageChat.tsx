import React from "react";
import MessageList from "../../components/MessageList";
import MessageInput from "../../components/MessageInput";
import { useLocation } from "react-router-dom"; // Add this line
import { useState, useEffect } from "react";
import queryString from "query-string";
import { Message, UserPrivate, User } from "../interfaces";
import SocketService from "../../services/Socket-service";
import { Box } from "@mui/material";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

interface RoomChatProps {
  // Define any props you need for the component
  destination: string | null;
  name: string | null;
}

const GroupeChat: React.FC<RoomChatProps> = ({ destination, name }) => {
  //usestate pour le nom et la chambre et le reste =============================================
  const location = useLocation(); // Add this line
  const [nom, setName] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [user, setUser] = useState<User>();
  //============================================================================================

  useEffect(() => {
    console.log("useffect socket");
    // Connexion initiale au socket
    SocketServiceInstance = SocketService.getInstanceIO();

    // Nettoyage : fermer la connexion lorsque le composant est démonté
    return () => {
      SocketServiceInstance.closeInstanceIO();
    };
  }, []); // Exécuté une seule fois lors du montage du composant

  useEffect(() => {
    if (name !== null && destination !== null) {
      setName(name);
      if (destination) {
        console.log("useffect join group chat");
        setUser({ id: " ", username: name, room: destination });
        SocketServiceInstance.joinGroupChat(name, destination, (error: string) => {
          if (error) {
            alert(error);
            console.error(error);
          }
        });
        SocketServiceInstance.listenOnMessageRoom((message: Message) => {
          setMessages((messages) => [...messages, message]);
          console.log(message);
        });
      }
    }
  }, [destination]);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();
    console.log(message);
    console.log("Message sent");
    if (message && destination) {
      console.log("Message sent in activation")
      SocketServiceInstance.sendRoomMessage(
        message,
        (error: any | null, message: Message | null) => {
          if (error) {
            // Handle the error
            console.error(error);
            console.log(error)
            console.log("error"); 
          } else {
            if (message) setMessages((messages) => [...messages, message]);
          }
        }
      );
      setMessage("");
    }
  };

  return (
    <Box sx={{ height: "100%" }}>
      <Box sx={{ height: "80%" }}>
        <MessageList messages={messages} name={name} />
      </Box>
      <Box
        sx={{
          height: "20%",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          width: "100%",
        }}
      >
        <MessageInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        />
      </Box>
    </Box>
  );
};
export default GroupeChat;
