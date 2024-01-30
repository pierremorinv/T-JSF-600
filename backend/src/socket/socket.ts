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
    console.log(socket.id);

    //join room user
    socket.on("join", (user: User, callback) => {
      console.log("user join room");
      console.log(user);
      //on vérifie si le nom d'utilisateur n'est pas déjà pris
      const existingUser = this.users.find(
        (u) =>  u.name === user.name
      );
      if (existingUser) {
        return callback("Username is taken");
      }
      //on ajoute l'utilisateur à la liste des users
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
    socket.on("privateMessage",(message: string, callback: any,destination : string) => this.privateMessage(socket, message, callback,destination));

    socket.on("disconnect", () => this.Disconnect(socket));
  };

  privateMessage = (socket: Socket, message: string, callback: any,destination : string) => { 
    console.log("message: " + message);
    const user: User | undefined = this.users.find(
      (user) => user.id === socket.id
    );
    if (!user) {
      //Si pas de user trouvé avec l'id socket.id
      console.log("No user found with the given id");
      return;
    }
    const userDestination: User | undefined = this.users.find(
      (user) => user.name === destination
    );
    if (!userDestination) {
      //Si pas de user trouvé avec l'id socket.id
      console.log("No user found with the given name");
      return;
    }
    //on emet un evenement au client maintenant de le recevoir
    this.io.to(userDestination?.id).emit("privateMessage", { user: user?.name, text: message });
  }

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

  Disconnect = (socket: Socket) => {
    console.log("user disconnected");
    const user: User | undefined = this.users.find(
      (user) => user.id === socket.id
    );
    if (!user) {
      //Si pas de user trouvé avec l'id socket.id
      console.log("No user found with the given id");
      return;
    }
    //on supprime de la liste des users l'utilisateur qui vient de se déconnecter
    this.users = this.users.filter((user) => user.id !== socket.id);
    this.io
      .to(user.room)
      .emit("message", { user: "Admin", text: `${user.name} has left.` });
    this.io
      .to(user.room)
      .emit("roomData", {
        room: user.room,
        users: this.users.filter((user) => user.room === user.room),
      });
  };
}
