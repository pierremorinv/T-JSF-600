import exp from "constants";
import io, { Socket } from "socket.io-client";
import { Message, UserPrivate } from "../features/interfaces";
//Endpoint of the server
const ENDPOINT = "http://localhost:9001/";

/**
 * @class SocketService
 * @description
 * This class is a singleton class that is used to create a socket connection to the server.
 * It is used to manage the socket events in the private chat
 * It is used to manage the socket events in the group chat
 */
class SocketService {
  private static instance: SocketService | null = null;
  public socket: Socket;

  private constructor() {
    this.socket = io(ENDPOINT);
  }
  /**
   * @returns SocketService
   * @description
   * This method is used to create a new instance of the SocketService class if it does not exist.
   * It is used to avoid multiple instances of the server socket
   * It is used to access the server socket from other files
   */
  public static getInstanceIO(): SocketService {
    if (!SocketService.instance) {
      SocketService.instance = new SocketService();
    }
    return SocketService.instance;
  }

  public static updateInstanceIO(): void {
    if (SocketService.instance) {
      SocketService.instance = new SocketService();
    }
  }
  /**
   * @returns void
   * @description
   * This method is used to close the socket connection.
   */
  public closeInstanceIO() {
    if (this.socket) {
      this.socket.close();
    }
  }
  /**
   * @param name
   * @param callback join
   * @returns void
   * @description
   * This method is used to join a chat.
   * It is used to join a chat when a user connects to the server socket
   */
  public joinChat(name: string, callback: (data: any) => void) {
    console.log("join chaaat requete service");
    console.log(name);
    this.socket.emit(
      "join",
      { id: " ", username: name, room: null },
      (error: string) => {
        if (error) {
          console.log(error);
          callback(error);
        }
      }
    );
  }
  /**
   * @param name string
   * @param destination string
   * @returns void
   * @description
   * This method is used to join a private chat.
   */
  public joinPrivateChat(
    name: string,
    destination: string,
    callback: (data: any) => void
  ) {
    console.log("join private chat requete service");
    console.log("hihihihihih");
    this.socket.emit(
      "joinPrivate",
      { id: " ", username: name, destination: destination },
      (error: string) => {
        if (error) {
          callback(error);
        }
      }
    );
  }
  /**
   * @param name string
   * @param room string
   * @returns void
   * @description
   * This method is used to join a group chat.
   * It is used to join a group chat when a user connects to the server socket
   */
  public joinGroupChat(
    name: string,
    room: string,
    callback: (data: any) => void
  ) {
    console.log("join group chat requete service");
    this.socket.emit(
      "joinRoom",
      { id: " ", username: name, room: room },
      (error: string) => {
        if (error) {
          callback(error);
        }
      }
    );
  }

  /**
   * @param message string
   * @param callback
   * @returns void
   * @description
   * This method is used to send a message to a room.
   * It is used to send a message to a room when a user connects to the server socket
   * */
  public listenOnMessageRoom(callback: (data: any) => void) {
    this.socket.on("message", (message: Message) => {
      callback(message);
    });
  }

  /**
   * @param callback
   * @returns void
   * @description
   * This method is used to listen for private messages.
   * It is used to listen for private messages when a user connects to the server socket
   * we use callback function to listen for private messages and call a function we pass to trait the data
   */
  public listenOnPrivateMessage(callback: (data: any) => void) {
    this.socket.on("privateMessage", (data: any) => {
      callback(data);
    });
  }

  /**
   * @param callback
   * @returns void
   * @description
   * This method is used to listen for active users.
   * It is used to listen for active users when a user connects to the server socket
   */
  public listenUsersActive(callback: (data: any) => void) {
    this.socket.on("allUsers", (data: any) => {
      callback(data);
    });
  }
  public listenUserConnected(callback: (data: any) => void) {
    this.socket.on("userComeOnline", (data: any) => {
      callback(data);
    });
  }
  public listenRooms(callback: (data: any) => void) {
    this.socket.on("allRooms", (data: any) => {
      console.log(data);
      callback(data);
    });
  }
  public roomCreated(callback: (data: any) => void) {
    this.socket.on("newRoom", (data: any) => {
      callback(data);
    });
  }
  /**
   * @param message string
   * @param callback
   * @returns void
   * @description
   * This method is used to send a private message.
   * It is used to send a private message when a user connects to the server socket
   */
  public sendPrivateMessage(
    message: string,
    destination: string,
    callback: (error: any, data: any) => void
  ) {
    this.socket.emit(
      "privateMessage",
      { message, destination },
      (error: any | null, message: Message | null) => {
        callback(error, message);
      }
    );
  }

  /**
   * @param message
   * @param callback
   * @returns void
   * @description
   * This method is used to send a message to a room.
   */
  public sendRoomMessage(
    message: string,
    callback: (error: any | null, message: Message | null) => void
  ) {
    console.log("send message service");
    console.log(message);
    this.socket.emit(
      "sendMessage",
      message,
      (error: any | null, message: Message | null) => {
        callback(error, message);
      }
    );
  }
  public deleteRoom(room: string, callback: (error: any) => void) {
    this.socket.emit("deleteRoom", room, (error: any) => {
      callback(error);
    });
  }
}

export default SocketService;
