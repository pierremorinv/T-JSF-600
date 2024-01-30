import app from "./app";
import { PORT } from "./constants/api.constants";
import http from "http";
import { ServerSocket } from "./socket/socket";

const server = http.createServer(app);
new ServerSocket(server);

/** Socket Information */
app.get("/status", (req, res, next) => {
  return res.status(200).json({ users: ServerSocket.instance.users });
});

server.listen(PORT, () => console.log(`Listening on port ${PORT}`));
