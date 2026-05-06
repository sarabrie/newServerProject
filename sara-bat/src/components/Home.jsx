import { NavLink, Outlet, useNavigate } from "react-router-dom";

function Home({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <header>
        <h1>{user.username}</h1>
      </header>
      <nav>
        <NavLink to={`/users/${user.id}/Info`}>Info</NavLink> |{" "}
        <NavLink to={`/users/${user.id}/todos`}>Todos</NavLink> |{" "}
        <NavLink to={`/users/${user.id}/posts`}>Posts</NavLink> |{" "}
        <button onClick={handleLogout}>Logout</button>

      </nav>

      <hr />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Home;
