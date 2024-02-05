import React, { useState, useEffect } from "react";
import queryString from "query-string";
import io, { Socket } from "socket.io-client"; // Importe également le type Socket
import { useLocation } from "react-router-dom"; // Add this line

export interface User {
  id: string;
  name: string;
  room: string;
}

const ENDPOINT = "http://localhost:9001/";

let socket: Socket;

const Chat: React.FC = () => {
  const location = useLocation(); // Add this line
  const [nom, setName] = useState<string>("");
  const [chambre, setRoom] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<string[]>([]);
  const [user, setUser] = useState<User>();

  useEffect(() => {
    console.log("useffect socket")
    // Connexion initiale au socket
    socket = io(ENDPOINT);

    // Nettoyage : fermer la connexion lorsque le composant est démonté

  }, []); // Exécuté une seule fois lors du montage du composant


  useEffect(() => {

    console.log("useffect monted")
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

    socket.emit(
      "join",
      { id: " ", name: name, room: room },
      (error: string) => {
        if (error) {
          alert(error);
        }
      }
    );
  }, [location.search]);

  useEffect(() => {
    console.log("useffect message")
    socket.on("message", (message: string) => {
      console.log(message);
      console.log("message");
      setMessages((messages) => [...messages, message]);
    });

    socket.on("users", (users: User[]) => {
      console.log("hi");
      console.log(users);
      setUsers(users);
    });
  }, []);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();

    if (message) {
      socket.emit("sendMessage", message, () => setMessage(""));
    }
  };

  return (
    <div className="outerContainer">
      <div className="container"></div>
    </div>
  );
};

export default Chat;
