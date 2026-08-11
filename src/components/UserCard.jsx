import { Link } from "react-router-dom";
import Avatar from "./Avatar";

export default function UserCard({ user, onDelete }) {
  return (
    <article className="user-card">
      <div className="user-card-head">
        <Avatar name={user.name} />
        <div className="who">
          <div className="name">{user.name}</div>
          <div className="username">@{user.username}</div>
        </div>
      </div>

      <dl>
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{user.phone}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{user.address?.city || "—"}</dd>
        </div>
      </dl>

      <div className="user-card-actions">
        <Link to={`/users/${user.id}`} className="btn btn-ghost btn-sm">
          View
        </Link>
        <Link to={`/users/${user.id}/edit`} className="btn btn-edit btn-sm">
          Edit
        </Link>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(user)}>
          Delete
        </button>
      </div>
    </article>
  );
}
