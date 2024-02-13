import React from "react";
import Grid from "@mui/material/Grid";
import Groups2Icon from "@mui/icons-material/Groups2";
import { Container } from "@mui/material";
import {Button} from "@mui/material";
import {Typography} from "@mui/material";
import {Stack} from "@mui/material"

const InterfaceMessage = () => {
  const rooms = ["Room 1", "Room 2", "Room 3"]; // Example data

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
          {rooms.map((room) => (
            <Button key={room} variant="outlined">
              {room}
            </Button>
          ))}
        </Stack>
      </Grid>
    </Grid>
  </Container>
  );
};

export default InterfaceMessage;
