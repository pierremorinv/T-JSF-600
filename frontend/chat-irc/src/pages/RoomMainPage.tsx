import React from "react";
import SideBar from "../components/SideBar";
import { useState, useEffect } from "react";
import { Message, UserPrivate, User, Room } from "../features/interfaces";
import SocketService from "../services/Socket-service";
import { useLocation } from "react-router";
import { useNavigate } from "react-router-dom";
import GroupeChat from "../features/room-chat/GroupeMessageChat";
//================================================================================================
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import InterfaceMessage from "../components/InterfaceMessageMenu";

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const RoomMainPage: React.FC = () => {
  const location = useLocation(); // Add this line
  const navigate = useNavigate();
  //usestate pour le nom et la chambre et le reste =============================================
  const [name, setName] = useState<string>("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [room, setRoom] = useState<Room>();
  const [destination, setDestination] = useState<string  | null>(null);
  //============================================================================================
  useEffect(() => {
    console.log("useffect socket");
    const params = new URLSearchParams(location.search);
    console.log(params);
    const nameParam = params.get("name");
    console.log(nameParam);

    if (nameParam) setName(nameParam);
    // Connexion initiale au socket
    SocketServiceInstance = SocketService.getInstanceIO();

    // Nettoyage : fermer la connexion lorsque le composant est démonté
    return () => {
      SocketServiceInstance.closeInstanceIO();
    };
  }, []); // Exécuté une seule fois lors du montage du composant

  useEffect(() => {
    if (name != "" && name != null) {
      console.log("useffect join chat");
      SocketServiceInstance.joinChat(name, (error: string) => {
        if (error) {
          console?.log(error);
          alert(error);
          navigate("/");
        }
      });
      SocketServiceInstance.listenRooms((rooms: Room[]) => {
        setRooms(rooms);
        console.log(rooms);
      });
      SocketServiceInstance.roomCreated((room: Room) => {
        setRooms((rooms) => [...rooms, room]);
        console.log(room);
      });
    }
  }, [name]);

  const handAddDestination = (name: string) => {
    setDestination(name);
    console.log("destination : " + name);
  };

  return (
    <Grid container component="main" sx={{ height: "100vh" }}>
      <SideBar></SideBar>
      <Grid
        item
        xs={false}
        sm={8}
        md={10}
        sx={{
          display: "flex",
          backgroundColor: (t) =>
            t.palette.mode === "light"
              ? t.palette.grey[50]
              : t.palette.grey[900],
        }}
      >
        <Box
          sx={{
            width: "40%",
            backgroundColor: (t) =>
              t.palette.mode === "light"
                ? t.palette.grey[500]
                : t.palette.grey[900],
          }}
        >
          <InterfaceMessage
            rooms={rooms}
            handAddDestination={handAddDestination}
          />
        </Box>
        <Box sx={{ width: "60%" }}>
          <GroupeChat destination={destination} name={name} />
        </Box>
      </Grid>
    </Grid>
  );
};

export default RoomMainPage;
