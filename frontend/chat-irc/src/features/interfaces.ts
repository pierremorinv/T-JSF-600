export interface UserPrivate {
  id: string;
  username: string;
  destination: string | null;
}

export interface Message {
  user: string;
  text: string;
}

export interface Room {
  id: number;
  name: string;
  date: Date;
}

export interface User {
  id: string;
  username: string;
  room: string;
}
