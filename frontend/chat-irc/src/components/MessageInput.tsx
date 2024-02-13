import React from "react";
import { Box, TextField, Button } from "@mui/material";

interface MessageInputProps {
  sendMessage: (event: React.FormEvent) => void;
  message: string;
  setMessage: (message: string) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({
  sendMessage,
  message,
  setMessage,
}) => {
  return (
    <Box
      component="form"
      onSubmit={(e) => sendMessage(e)}
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "1.5rem 3rem",
        width: "100%",
      }}
    >
      <TextField
        placeholder="ecrivez votre message ici"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        variant="outlined"
        sx={{ marginRight: "0.5rem", flexGrow: 1 }}
      />
      <Button variant="contained" color="primary" type="submit">
        Send
      </Button>
    </Box>
  );
};

export default MessageInput;
