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
    this.socket.emit(
      "joinPrivate",
      { id: " ", name: name, destination: destination },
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
    this.socket.emit(
      "join",
      { id: " ", name: name, room: room },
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
    this.socket.on("activeUsers", (data: any) => {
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
  public sendRoomMessage(message: string,callback : () => void){
    this.socket.emit("sendMessage", message, () => callback());
  }
}

export default SocketService;
