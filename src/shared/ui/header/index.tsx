import { Link } from "react-router";

const Header = () => {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <Link data-testid="home-link" to="/">
        Home
      </Link>
      <Link id="users-button" data-testid="users-link" to="/users">
        Users
      </Link>
      <Link data-testid="counter-link" to="/counter">
        Counter
      </Link>
    </div>
  );
};

export default Header;
