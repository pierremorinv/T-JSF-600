import React from "react";
import SideBar from "../components/SideBar";
import ChatBox from "../components/ChatBox";
import InterfaceMessage from "../components/InterfaceMessage";
import MainMessage from "../components/MainMessage";
import MessageBox from "../components/MessageBox";
import { useLocation } from "react-router-dom"; // Add this line
import { useState, useEffect } from "react";
import queryString from "query-string";
import io, { Socket } from "socket.io-client"; // Importe également le type Socket
import { User } from "./Main-page";
//import './Main-page.scss';

const ENDPOINT = "http://localhost:9001/";

export interface UserPrivate {
  id: string;
  name: string;
  destination: string;
}

export interface Message {
  user: string;
  text: string;
}

let socket: Socket;

const PrivateMainPage: React.FC = () => {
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
    socket = io(ENDPOINT);

    // Nettoyage : fermer la connexion lorsque le composant est démonté
  }, []); // Exécuté une seule fois lors du montage du composant

  useEffect(() => {
    console.log("useffect monted");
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

    socket.emit(
      "joinPrivate",
      { id: " ", name: name, destination: destination },
      (error: string) => {
        if (error) {
          alert(error);
        }
      }
    );
  }, [location.search]);

  useEffect(() => {
    console.log("useffect message");
    socket.on("privateMessage", (message: Message) => {
      console.log(message);
      console.log("message");
      setMessages((messages) => [...messages, message]);
    });

    socket.on("users", (users: User[]) => {
      console.log(users);
      setUsers(users);
    });
  }, []);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();

    if (message && destination) {
      console.log(message);
      socket.emit(
        "privateMessage",
        { message, destination },
        (message: Message) => {
          if (message) {
            setMessages((messages) => [...messages,message])
          }
        }
      );
    }
  };

  return (
    <div className="app">
      <SideBar></SideBar>
      <div className="message-section">
        <InterfaceMessage></InterfaceMessage>
        <MainMessage messages={messages}></MainMessage>
        <MessageBox
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
        ></MessageBox>
      </div>
    </div>
  );
};

export default PrivateMainPage;
