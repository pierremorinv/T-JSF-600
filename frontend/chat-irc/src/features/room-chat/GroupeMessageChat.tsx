import React from "react";
import MessageList from "../../components/MessageList";
import MessageInput from "../../components/MessageInput";
import { useLocation } from "react-router-dom"; // Add this line
import { useState, useEffect } from "react";
import queryString from "query-string";
import SocketService from "../../services/Socket-service";
import { Message, UserPrivate, User } from "../interfaces";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const GroupeChat: React.FC = () => {
  //usestate pour le nom et la chambre et le reste =============================================
  const location = useLocation(); // Add this line
  const [nom, setName] = useState<string>("");
  const [chambre, setRoom] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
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
    const { name, room } = queryString.parse(location.search) as {
      name: string;
      room: string;
    };

    setRoom(room);
    setName(name);
    setUser({
      id: " ",
      name: nom,
      room: chambre,
    });

    SocketServiceInstance.joinGroupChat(name, room, (error: string) => {
      if (error) {
        alert(error);
      }
    });
  }, [location.search]);

  useEffect(() => {
    console.log("useffect message");
    SocketServiceInstance.listenOnMessageRoom((message: Message) => {
      setMessages((messages) => [...messages, message]);
    });

    SocketServiceInstance.listenUsersActive((users: User[]) => {
      setUsers(users);
    });
  }, []);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();

    if (message) {
      SocketServiceInstance.sendRoomMessage(message, () => {
        setMessage("");
      });
    }
  };

  return (
    <div className="">
      <MessageList messages={messages}></MessageList>
      <MessageInput
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
      ></MessageInput>
    </div>
  );
};

export default GroupeChat;
