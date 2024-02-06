export interface UserPrivate {
  id: string;
  name: string;
  destination: string;
}

export interface Message {
  user: string;
  text: string;
}

export interface User {
  id: string;
  name: string;
  room: string;
}
