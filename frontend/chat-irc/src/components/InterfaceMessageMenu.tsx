import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import Groups2Icon from "@mui/icons-material/Groups2";
import { Container, TextField } from "@mui/material";
import {Button} from "@mui/material";
import {Typography} from "@mui/material";
import {Stack} from "@mui/material"
import { Room } from "../features/interfaces";

interface InterfaceMessageRoomsProps {
  // Define any props you need for the component
  rooms : Room[];
  handAddDestination : (name : string) => void;
}

const InterfaceMessage :  React.FC<InterfaceMessageRoomsProps>  = ({rooms,handAddDestination}) => {
  const [newRoomName, setNewRoomName] = useState("");

  const handleCreateRoom = () => {
    handAddDestination(newRoomName);
    setNewRoomName("");
  };

  return (
    <Container maxWidth="sm">
      <Grid container direction="column" alignItems="center">
        <Grid item>
          <Stack direction="row" spacing={12} alignItems="center" sx = {{marginTop  : "4rem"}}>
            <Groups2Icon fontSize="large" />
            <Typography variant="h5">Room Chat</Typography>
          </Stack>
        </Grid>
        <Grid item sx={{marginTop : "15rem"}}>
          <Stack spacing={1}>
            {rooms.map((room,index) => (
              <Button key={index} variant="outlined" onClick={() => handAddDestination(room.name)}>
                {room.name}
              </Button>
            ))}
            <TextField
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              label="New Room Name"
            />
            <Button variant="contained" onClick={handleCreateRoom}>
              Create Your Room
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
};

export default InterfaceMessage;