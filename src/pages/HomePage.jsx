import { useState } from "react";
import { Link } from "react-router-dom";
import { useUsers } from "../context/UsersContext";
import { useToast } from "../context/ToastContext";
import UserCard from "../components/UserCard";
import SkeletonGrid from "../components/SkeletonGrid";
import ConfirmDialog from "../components/ConfirmDialog";

export default function HomePage() {
  const { users, isLoading, error, reload, removeUser } = useUsers();
  const { notify } = useToast();
  const [pendingDelete, setPendingDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function confirmDelete() {
    if (!pendingDelete) return;
    setIsDeleting(true);
    try {
      await removeUser(pendingDelete.id);
      notify(`${pendingDelete.name} was deleted.`, "success");
      setPendingDelete(null);
    } catch {
      notify(`Couldn't delete ${pendingDelete.name}. Please try again.`, "error");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Users</h1>
          <span className="count-pill">
            {isLoading ? "loading…" : `${users.length} on record`}
          </span>
        </div>
      </div>

      {error && (
        <div className="state-banner error" role="alert">
          <h3>Couldn't load users</h3>
          <p>{error}</p>
          <button className="btn btn-primary btn-sm" onClick={reload}>
            Try again
          </button>
        </div>
      )}

      {isLoading && <SkeletonGrid />}

      {!isLoading && !error && users.length === 0 && (
        <div className="state-banner empty">
          <h3>No users yet</h3>
          <p>Add your first user to get started.</p>
          <Link to="/users/new" className="btn btn-primary btn-sm">
            + New user
          </Link>
        </div>
      )}

      {!isLoading && !error && users.length > 0 && (
        <div className="user-grid">
          {users.map((u) => (
            <UserCard key={u.id} user={u} onDelete={setPendingDelete} />
          ))}
        </div>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title={`Delete ${pendingDelete.name}?`}
          description="This removes the user from your list. This action can't be undone."
          isBusy={isDeleting}
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </>
  );
}
