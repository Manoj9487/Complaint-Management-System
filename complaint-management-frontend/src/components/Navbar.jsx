import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const saved = useSelector(state => state.saved);

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/complaints">Complaints</Link>
      <Link to="/saved">Saved Complaints ({saved.length})</Link>
      {!user && (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      )}
      {user && <Link to="/logout">Logout</Link>}
    </nav>
  );
}

export default Navbar;