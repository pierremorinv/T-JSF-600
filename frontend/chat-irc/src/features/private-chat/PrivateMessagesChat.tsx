import React from "react";
import MainMessage from "../../components/MainMessage";
import MessageBox from "../../components/MessageBox";
import { useLocation } from "react-router-dom"; // Add this line
import { useState, useEffect } from "react";
import queryString from "query-string";
import { Message, UserPrivate, User } from "../interfaces";
import SocketService from "../../services/Socket-service";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const PrivateChat: React.FC = () => {
  //usestate pour le nom et la chambre et le reste =============================================
  const location = useLocation(); // Add this line
  const [nom, setName] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [user, setUser] = useState<UserPrivate>();
  const [destination, setDestination] = useState<string>("");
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
    const { name, destination } = queryString.parse(location.search) as {
      name: string;
      destination: string;
    };

    setDestination(destination);
    setName(name);
    setUser({
      id: " ",
      name: nom,
      destination: destination,
    });

    SocketServiceInstance.joinPrivateChat(
      name,
      destination,
      (error: string) => {
        if (error) {
          alert(error);
        }
      }
    );
  }, [location.search]);

  useEffect(() => {
    SocketServiceInstance.listenOnPrivateMessage((message: Message) => {
      setMessages((messages) => [...messages, message]);
    });

    SocketServiceInstance.listenUsersActive((users: User[]) => {
      setUsers(users);
    });
  }, []);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();
    if (message && destination) {
      SocketServiceInstance.sendPrivateMessage(
        message,
        destination,
        (error: any | null, message: Message | null) => {
          if (error) {
            // Handle the error
            console.error(error);
          } else {
            if (message) setMessages((messages) => [...messages, message]);
          }
        }
      );
      setMessage("");
    }
  };

  return (
    <div className="">
      <MainMessage messages={messages}></MainMessage>
      <MessageBox
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
      ></MessageBox>
    </div>
  );
};

export default PrivateChat;
