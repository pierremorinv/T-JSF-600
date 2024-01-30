const SideBar = () => {
  return (
    <section className="section-side-bar">
      <input placeholder="Recherchez ici"></input>
      <div className="channel-content">
        <h2>Rejoindre un Channel</h2>
        <ul>
          <li>Channel 1</li>
          <li>Channel 2</li>
          <li>Channel 3</li>
          <li>Channel 4</li>
        </ul>
      </div>
      <div>
        <h2>Favorites</h2>
        <ul>
          <li>User 1</li>
          <li>User 2</li>
          <li>User 3</li>
          <li>User 4</li>
        </ul>
      </div>
    </section>
  );
};

export default SideBar;
