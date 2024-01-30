const ChatBox = () => {
  return (
    <form className="chat-box">
      <div>
        <label>Channel</label>
        <input
          name="channel"
          id="channel"
          type="text"
          placeholder="Rejoindre un channel"
        ></input>
      </div>
      <div>
        <label>User</label>
        <input id="user" type="text" placeholder="Créer un utilisateur"></input>
      </div>
    </form>
  );
};

export default ChatBox;
