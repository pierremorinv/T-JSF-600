import React from "react";
import { Message } from "../features/interfaces";
import { Box, Typography } from "@mui/material";

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const messages2: Message[] = [
    {
      user: 'John Doe',
      text: 'Hello, how are you?',
    },
    {
      user: 'Jane Doe',
      text: 'I am fine, thank you!',
    },
    {
      user: 'John Doe',
      text: 'Great to hear that.',
    },
  ];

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
      {messages2.length > 0 ? (
        messages2.map((message, index) => (
          <Box
            key={index}
            sx={{
              padding: "1rem",
              borderRadius: "1rem",
              bgcolor: "grey.200",
              alignSelf: message.user === "You" ? "flex-end" : "flex-start",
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
