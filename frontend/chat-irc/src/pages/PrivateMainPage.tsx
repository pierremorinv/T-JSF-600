import React from "react";
import SideBar from "../components/SideBar";
import { useState, useEffect } from "react";
import { Message, UserPrivate, User } from "../features/interfaces";
import SocketService from "../services/Socket-service";
import PrivateChat from "../features/private-chat/PrivateMessagesChat";
import InterfaceMessagePrivate from "../components/InterfaceMessageMenuPrivate";
//================================================================================================
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
//=====================================================================================================

const ENDPOINT = "http://localhost:9001/";

let SocketServiceInstance: SocketService;

const PrivateMainPage: React.FC = () => {
  //usestate pour le nom et la chambre et le reste =============================================
  const [nom, setName] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<UserPrivate>();
  const [destination, setDestination] = useState<string | null>(null);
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
    SocketServiceInstance.listenUsersActive((users: User[]) => {
      setUsers(users);
      console.log(users);
    });
  }, []);

  const handAddDestination = (name: string) => {  
    setDestination(name);
  }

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
          <InterfaceMessagePrivate users={users} handAddDestination={handAddDestination} />
        </Box>
        <Box sx={{ width: "60%" }}>
          <PrivateChat destination={destination} name={nom} />
        </Box>
      </Grid>
    </Grid>
  );
};

export default PrivateMainPage;
