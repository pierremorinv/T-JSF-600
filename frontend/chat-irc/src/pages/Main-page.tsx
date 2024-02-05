import React from 'react';
import SideBar from '../components/SideBar';
import ChatBox from '../components/ChatBox';
import InterfaceMessage from '../components/InterfaceMessage';
import MainMessage from '../components/MainMessage';
import MessageBox from '../components/MessageBox';
import { useLocation } from "react-router-dom"; // Add this line
import { useState ,useEffect} from 'react';
import queryString from "query-string";
import io, { Socket } from "socket.io-client"; // Importe également le type Socket
//import './Main-page.scss';

const ENDPOINT = "http://localhost:9001/";


export interface User {
  id: string;
  name: string;
  room: string;
}

export interface Message {
  user: string;
  text: string;
}


let socket: Socket;


const Mainpage: React.FC = () => {
  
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
    socket.on("message", (message: Message) => {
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
    <div className="app">
        <SideBar></SideBar>
        <div className="message-section">
          <InterfaceMessage></InterfaceMessage>
          <MainMessage messages={messages}></MainMessage>
          <MessageBox message={message} setMessage={setMessage} sendMessage={sendMessage} ></MessageBox>
        </div>
      </div>
  );
}

export default Mainpage;

