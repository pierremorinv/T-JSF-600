import React from "react";
import SideBar from "../components/SideBar";
import { useState, useEffect } from "react";
import { Message, UserPrivate, User } from "../features/interfaces";
import SocketService from "../services/Socket-service";
import PrivateChat from "../features/private-chat/PrivateMessagesChat";
import InterfaceMessage from "../components/InterfaceMessage";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const PrivateMainPage: React.FC = () => {
  //usestate pour le nom et la chambre et le reste =============================================
  const [nom, setName] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<UserPrivate>();
  //============================================================================================

  useEffect(() => {}, []); // Exécuté une seule fois lors du montage du composant

  useEffect(() => {}, []);

  return (
    <div className="app">
      <SideBar></SideBar>
      <div className="message-section">
        <InterfaceMessage></InterfaceMessage>
        <PrivateChat></PrivateChat>
      </div>
    </div>
  );
};

export default PrivateMainPage;
