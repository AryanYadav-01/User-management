import { Link, Outlet } from "react-router-dom";
import { useUsers } from "../context/UsersContext";

export default function Layout() {
  const { users } = useUsers();

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand-mark">
            <span className="dot" aria-hidden="true" />
            <span>Directory</span>
            <small>{users.length ? `${users.length} users` : ""}</small>
          </Link>
          <Link to="/users/new" className="btn btn-primary btn-sm">
            + New user
          </Link>
        </div>
      </header>
      <main>
        <div className="container">
          <Outlet />
        </div>
      </main>
    </>
  );
}
