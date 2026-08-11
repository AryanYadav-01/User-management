import { Link, useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../context/UsersContext";
import { useToast } from "../context/ToastContext";
import UserForm from "../components/UserForm";
import SkeletonGrid from "../components/SkeletonGrid";
import { userToFormData } from "../types";

export default function EditUserPage() {
  const { id } = useParams();
  const { getUser, editUser, isLoading } = useUsers();
  const { notify } = useToast();
  const navigate = useNavigate();

  const user = id ? getUser(Number(id)) : undefined;

  async function handleUpdate(data) {
    if (!user) return;
    try {
      const updated = await editUser(user.id, data);
      notify(`${updated.name} was updated.`, "success");
      navigate(`/users/${updated.id}`);
    } catch {
      notify("Couldn't save changes. Please try again.", "error");
    }
  }

  if (isLoading) {
    return <SkeletonGrid count={1} />;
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
      <Link to={`/users/${user.id}`} className="back-link" style={{ marginTop: 24 }}>
        ← Back to {user.name}
      </Link>
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1>Edit user</h1>
      </div>
      <UserForm
        initialData={userToFormData(user)}
        submitLabel="Save changes"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/users/${user.id}`)}
      />
    </>
  );
}
