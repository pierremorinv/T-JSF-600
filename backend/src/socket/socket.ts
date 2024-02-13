import { Server as HttpServer } from "http";
import { Socket, Server } from "socket.io";
import User from "../interfaces/User";
import UserPrivate from "../interfaces/UserPrivate";
import Message from "../interfaces/Message";
import UserService from "../services/UserService";
import RoomService from "../services/RoomService";
import MessageService from "../services/MessageService";

/*
 * Use of singleton pattern to avoid multiple instances of the server socket
 * This class is used to manage the socket server
 * It contains the list of users and rooms
 * It also contains the methods to manage the socket events
 * The server socket is created in the server.ts file
 * The server socket is used to manage the socket events in the group chat
 * The server socket is used to manage the socket events in the private chat
 */
export class ServerSocket {
  /*
   * The instance of the server socket
   * It is used to avoid multiple instances of the server socket
   * It is used to access the server socket from other files
   * It is used to access the server socket from the server.ts file
   */
  public static instance: ServerSocket;
  /*
   * The server socket
   * It is used to manage the socket events
   * It is used to manage the socket events in the group chat
   * It is used to manage the socket events in the private chat
   */
  public io: Server;
  public users: User[] = [];
  public rooms: string[] = [];
  public messages: Message[] = [];

  /*
   * The constructor of the server socket
   * It is used to create the server socket
   * It is used to create the server socket in the server.ts file
   */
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
    /*
     * The method to start the listeners
     * It is used to start the listeners
     * It is used to start the listeners when a user connects
     * It is used to start the listeners when a user connects to the server socket
     * use function startListeners to start the listeners
     */

    this.io.on("connect", this.StartListeners);
  }

  /**
   * accept socket as parameter and returns void
   * @param socket
   */
  StartListeners = (socket: Socket) => {
    console.log("A user connected to the server socket");
    console.log(socket.id + " connected");

    // ======================  join room user ======================
    /*
     * The method to join a room
     * It is used to join a room
     * It is used to join a room when a user connects
     * accepts user and callback as parameters and returns void
     */
    socket.emit("rooms", this.rooms); 
    socket.emit("users", this.users); 
    
    socket.on("join", (user: User, callback) => {

      console.log("A user joined the room");
      console.log(user + " joined the room");
      //on vérifie si le nom d'utilisateur n'est pas déjà pris
      const existingUser = await UserService.findUserByName(user.name);
      if (existingUser) {
        return callback("Username is taken");
      }
      //on ajoute l'utilisateur à la liste des users
      user.id = socket.id;
      await UserService.createUser(user);
      this.users.push(user);
      if (user.room) {
        //socket join is for joining a room in socket.io
        socket.join(user.room);
      }
      //on emet un evenement au client maintenant de le recevoir
      socket.emit("message", {
        user: "admin",
        text: `${user.name}, welcome to room ${user.room}`,
      });
      //on emet un evenement à tous les clients sauf celui qui vient de se connecter
      if (user.room) {
        socket.broadcast.to(user.room).emit("message", {
          user: "admin",
          text: `${user.name}, has joined!`,
        });
        //this io .to is for sending a message to a room in socket.io and emit is for sending a message to all the clients in the room
        this.io.to(user.room).emit("users", this.users);
      }

      socket.on("sendMessage", (message: string, callback) => {
        this.roomMessage(socket, message, callback);
      });

      callback();
    });

    // ======================  join private room ======================
    /**
     * It is used to join a private room when a user connects
     * accepts user and callback as parameters and returns void
     * use function joinPrivate to join a private room
     */
    socket.on("joinPrivate", async (user: UserPrivate, callback) => {
      console.log("User joined the private room");
      console.log(user + " joined the private room");
      //on vérifie si le nom d'utilisateur n'est pas déjà pris
      const existingUser = await UserService.findUserByName(user.name);
      if (existingUser) {
        return callback("Username is taken");
      }
      //on ajoute l'utilisateur à la liste des users
      user.id = socket.id;
      user.room = undefined;
      this.users.push(user);
      callback();
    });
    //socket qui ecoute les envoies du message pour le diffuser à un seul utilisateur
    /*
     * It is used to send a private message when a user connects
     * accepts user and callback as parameters and returns void
     * use function privateMessage to send a private message and listen data from user contains message and destination
     */
    socket.on(
      "privateMessage",
      (data: { message: string; destination: string }, callback: any) => {
        this.privateMessage(socket, data.message, callback, data.destination);
      }
    );
    socket.on("disconnect", () => this.Disconnect(socket));
  };

  roomMessage = async (
    socket: Socket,
    message: string,
    callback: () => void
  ) => {
    const user = this.users.find((user) => user.id === socket.id);
    if (user) {
      if (user.room) {
        this.io
          .to(user.room)
          .emit("message", { user: user.name, text: message });
        await MessageService.createMessage({ user: user.name, text: message });
      }
    }
    callback();
  };
  /**
   * @param socket
   * @param message
   * @param callback
   * @param destination
   * @returns
   * use function privateMessage to send a private message
   * The method to send a private message
   */
  privateMessage = async (
    socket: Socket,
    message: string,
    callback: (error: any, data: any) => void,
    destination: string
  ) => {
    const user: User | undefined = this.users.find(
      (user) => user.id === socket.id
    );

    if (!user) {
      // If no user is found with the given socket ID, pass an error to the callback
      return callback("No user found with the given id", null);
    }

    const userDestination: User | undefined = this.users.find(
      (user) => user.name === destination
    );

    if (!userDestination) {
      // If no user is found with the given name, pass an error to the callback
      return callback("No user found with the given name", null);
    }

    // Emit an event to the client
    this.io
      .to(userDestination?.id)
      .emit("privateMessage", { user: user?.name, text: message });

    const messageToSave = {
      user: user.name,
      text: message,
    };
    await MessageService.createMessage(messageToSave);

    // If there's no error, pass null as the first argument to the callback
    callback(null, messageToSave);
  };

  // ======================  disconnect user ======================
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
    if (user.room) {
      this.io
        .to(user.room)
        .emit("message", { user: "Admin", text: `${user.name} has left.` });
      this.io.to(user.room).emit("roomData", {
        room: user.room,
        users: this.users.filter((user) => user.room === user.room),
      });
    }
  };
}
