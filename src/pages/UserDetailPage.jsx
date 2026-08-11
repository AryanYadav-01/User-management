import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../context/UsersContext";
import { useToast } from "../context/ToastContext";
import Avatar from "../components/Avatar";
import ConfirmDialog from "../components/ConfirmDialog";
import SkeletonGrid from "../components/SkeletonGrid";

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUser, isLoading, error, removeUser } = useUsers();
  const { notify } = useToast();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const user = id ? getUser(Number(id)) : undefined;

  async function handleDelete() {
    if (!user) return;
    setIsDeleting(true);
    try {
      await removeUser(user.id);
      notify(`${user.name} was deleted.`, "success");
      navigate("/");
    } catch {
      notify(`Couldn't delete ${user.name}. Please try again.`, "error");
      setIsDeleting(false);
    }
  }

  if (isLoading) {
    return <SkeletonGrid count={1} />;
  }

  if (error) {
    return (
      <div className="state-banner error" role="alert">
        <h3>Couldn't load this user</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="state-banner empty">
        <h3>User not found</h3>
        <p>This user may have been deleted, or the link is incorrect.</p>
        <Link to="/" className="btn btn-primary btn-sm">
          Back to all users
        </Link>
      </div>
    );
  }

  return (
    <>
      <Link to="/" className="back-link" style={{ marginTop: 24 }}>
        ← All users
      </Link>

      <div className="detail-card">
        <div className="detail-head">
          <Avatar name={user.name} size={56} />
          <div>
            <div className="name">{user.name}</div>
            <div className="username">@{user.username} · ID {user.id}</div>
          </div>
        </div>

        <div className="detail-section">
          <h4>Contact</h4>
          <div className="detail-row">
            <span className="k">Email</span>
            <span className="v">{user.email}</span>
          </div>
          <div className="detail-row">
            <span className="k">Phone</span>
            <span className="v">{user.phone}</span>
          </div>
          <div className="detail-row">
            <span className="k">Website</span>
            <span className="v">{user.website || "—"}</span>
          </div>
        </div>

        <div className="detail-section">
          <h4>Address</h4>
          <div className="detail-row">
            <span className="k">Street</span>
            <span className="v">
              {[user.address?.street, user.address?.suite].filter(Boolean).join(", ") || "—"}
            </span>
          </div>
          <div className="detail-row">
            <span className="k">City</span>
            <span className="v">{user.address?.city || "—"}</span>
          </div>
          <div className="detail-row">
            <span className="k">Zipcode</span>
            <span className="v">{user.address?.zipcode || "—"}</span>
          </div>
        </div>

        <div className="detail-section">
          <h4>Company</h4>
          <div className="detail-row">
            <span className="k">Name</span>
            <span className="v">{user.company?.name || "—"}</span>
          </div>
          {user.company?.catchPhrase && (
            <div className="detail-row">
              <span className="k">Motto</span>
              <span className="v">{user.company.catchPhrase}</span>
            </div>
          )}
        </div>

        <div className="detail-actions">
          <Link to={`/users/${user.id}/edit`} className="btn btn-edit">
            Edit user
          </Link>
          <button className="btn btn-danger" onClick={() => setConfirmingDelete(true)}>
            Delete user
          </button>
        </div>
      </div>

      {confirmingDelete && (
        <ConfirmDialog
          title={`Delete ${user.name}?`}
          description="This removes the user from your list. This action can't be undone."
          isBusy={isDeleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmingDelete(false)}
        />
      )}
    </>
  );
}
