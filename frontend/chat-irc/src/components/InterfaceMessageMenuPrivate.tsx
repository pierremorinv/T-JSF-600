import React from "react";
import Grid from "@mui/material/Grid";
import Groups2Icon from "@mui/icons-material/Groups2";
import { Container } from "@mui/material";
import {Button} from "@mui/material";
import {Typography} from "@mui/material";
import {Stack} from "@mui/material"
import { User, UserPrivate } from "../features/interfaces";

interface InterfaceMessagePrivateProps {
  // Define any props you need for the component
  users : User[];
  handAddDestination : (name : string) => void;
}

const InterfaceMessagePrivate :  React.FC<InterfaceMessagePrivateProps>  = ({users,handAddDestination}) => {

  return (
    <Container maxWidth="sm">
    <Grid container direction="column" alignItems="center">
      <Grid item>
        <Stack direction="row" spacing={12} alignItems="center" sx = {{marginTop  : "4rem"}}>
          <Groups2Icon fontSize="large" />
          <Typography variant="h5">Private Chat</Typography>
        </Stack>
      </Grid>
      <Grid item sx={{marginTop : "15rem"}}>
        <Stack spacing={1}>
          {users.map((user,index) => (
            <Button key={index} variant="outlined" onClick={() => handAddDestination(user.username)}>
              {user.username}
            </Button>
          ))}
        </Stack>
      </Grid>
    </Grid>
  </Container>
  );
};

export default InterfaceMessagePrivate;
