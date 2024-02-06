import User from "./User";

interface UserPrivate extends User {
  destination: string;
}

export default UserPrivate;
