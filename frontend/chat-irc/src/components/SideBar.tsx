import React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { Container, Stack } from "@mui/material";
import { deepOrange, grey } from "@mui/material/colors";
import Groups2Icon from "@mui/icons-material/Groups2";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import HomeIcon from "@mui/icons-material/Home";


interface SideBarProps {
  // Define any props you need for the login component
}

const SideBar : React.FC<SideBarProps>  = () => {
  return (
    <Grid
      item
      xs={12}
      sm={4}
      md={3}
      lg={2}
      sx={{
        backgroundColor: (t) =>
          t.palette.mode === "light" ? grey[800] : grey[500],
      }}
    >
      <Container sx={{ paddingTop: "2rem" }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: "center" }}>
          <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
          <Typography component="h5" variant="h6" color={"white"}>
            Nikolozi Neparidze
          </Typography>
        </Stack>
      </Container>

      <Stack spacing={3} sx={{ marginTop: "10rem",  paddingLeft : '24px'}}>
        <Button
          startIcon={<Groups2Icon fontSize="large" />}
          sx={{ color: 'white', justifyContent: 'flex-start' }}
        >
          <Typography component="h5" variant="h6">
            Rooms
          </Typography>
        </Button>
        <Button
          startIcon={<PeopleAltIcon fontSize="large" />}
          sx={{ color: 'white', justifyContent: 'flex-start' }}
        >
          <Typography component="h5" variant="h6">
            Private
          </Typography>
        </Button>
        <Button
          startIcon={<HomeIcon fontSize="large" />}
          sx={{ color: 'white', justifyContent: 'flex-start' }}
        >
          <Typography component="h5" variant="h6">
            Home
          </Typography>
        </Button>
      </Stack>
    </Grid>
  );
};

export default SideBar;