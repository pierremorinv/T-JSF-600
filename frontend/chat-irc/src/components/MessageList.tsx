import React from "react";
import { Message } from "../features/interfaces";
import { Box, Typography } from "@mui/material";

interface MessageListProps {
  messages: Message[],
  name: string | null;
}

const MessageList: React.FC<MessageListProps> = ({ messages,name }) => {
  console.log(messages)
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        maxHeight: "calc(100vh - 100px)",
        padding: "1rem",
        gap: "1rem",
        bgcolor: "background.paper",
        
      }}
    >
      {messages.length > 0 ? (
        messages.map((message, index) => (
          <Box
            key={index}
            sx={{
              padding: "1rem",
              borderRadius: "1rem",
              bgcolor: message.user === name ? "grey.200" : "grey.500",
              alignSelf: message.user === name ? "flex-end" : "flex-start",
            }}
          >
            <Typography variant="subtitle1">{message.user}</Typography>
            <Typography variant="body1">{message.text}</Typography>
          </Box>
        ))
      ) : (
        <Typography variant="subtitle1" color="text.secondary">
          Aucun message pour le moment
        </Typography>
      )}
    </Box>
  );
};

export default MessageList;
