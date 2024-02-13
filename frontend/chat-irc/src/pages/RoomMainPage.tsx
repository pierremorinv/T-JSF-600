import React from "react";
import SideBar from "../components/SideBar";
import { useState, useEffect } from "react";
import queryString from "query-string";
import { Message, UserPrivate, User } from "../features/interfaces";
import SocketService from "../services/Socket-service";
import GroupeChat from "../features/room-chat/GroupeMessageChat";
import InterfaceMessage from "../components/InterfaceMessageMenu";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const RoomMainPage: React.FC = () => {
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

        <GroupeChat></GroupeChat>
      </div>
    </div>
  );
};

export default RoomMainPage;
