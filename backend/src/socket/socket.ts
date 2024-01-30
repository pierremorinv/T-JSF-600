import { Server as HttpServer } from "http";
import { Socket, Server } from "socket.io";

export interface User {
  id: string;
  name: string;
  room: string;
}

//ici j'utilis singleton pour avoir une seule instance de socket dans tout le programme
export class ServerSocket {
  public static instance: ServerSocket;
  public io: Server;

  public users: User[] = [];
  public rooms: string[] = [];

  constructor(server: HttpServer) {
    ServerSocket.instance = this;
    this.io = new Server(server, {
      serveClient: false,
      pingInterval: 10000,
      pingTimeout: 5000,
      cookie: false,
      cors: {
        origin: "*",
      },
    });

    this.io.on("connect", this.StartListeners);
  }

  StartListeners = (socket: Socket) => {
    console.log("a user connected");

    //join room user
    socket.on("join", (user: User, callback) => {
      console.log("user join");
      user.id = socket.id;
      this.users.push(user);
      socket.join(user.room);
      socket.emit("message", {
        user: "admin",
        text: `${user.name}, welcome to room ${user.room}`,
      });
      socket.broadcast
        .to(user.room)
        .emit("message", { user: "admin", text: `${user.name}, has joined!` });
      this.io.to(user.room).emit("users", this.users);

      callback();
    });

    socket.on("sendMessage", (message: string, callback: any) =>
      this.sendMessage(socket, message, callback)
    );

    socket.on("disconnect", () => this.Disconnect(socket));
  };

  sendMessage = (socket: Socket, message: string, callback: any) => {
    console.log("message: " + message);
    const user: User | undefined = this.users.find(
      (user) => user.id === socket.id
    );
    if (!user) {
      //Si pas de user trouvé avec l'id socket.id
      console.log("No user found with the given id");
      return;
    }
    this.io.to(user?.room).emit("message", { user: user?.name, text: message });
  };

  Disconnect = (socket :Socket) => {
    console.log("user disconnected");
    const user: User | undefined = this.users.find(
      (user) => user.id === socket.id
    );
    if (!user) {
      //Si pas de user trouvé avec l'id socket.id
      console.log("No user found with the given id");
      return;
    }
    this.io.to(user.room).emit('message', { user: 'Admin', text: `${user.name} has left.` });
    this.io.to(user.room).emit('roomData', { room: user.room, users: this.users.filter((user) => user.room === user.room)});
  }
}
