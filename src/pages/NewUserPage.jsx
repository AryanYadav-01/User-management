import { Link, useNavigate } from "react-router-dom";
import { useUsers } from "../context/UsersContext";
import { useToast } from "../context/ToastContext";
import UserForm from "../components/UserForm";
import { emptyFormData } from "../types";

export default function NewUserPage() {
  const { addUser } = useUsers();
  const { notify } = useToast();
  const navigate = useNavigate();

  async function handleCreate(data) {
    try {
      const created = await addUser(data);
      notify(`${created.name} was added.`, "success");
      navigate(`/users/${created.id}`);
    } catch {
      notify("Couldn't create the user. Please try again.", "error");
    }
  }

  return (
    <>
      <Link to="/" className="back-link" style={{ marginTop: 24 }}>
        ← All users
      </Link>
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1>New user</h1>
      </div>
      <UserForm
        initialData={emptyFormData}
        submitLabel="Create user"
        onSubmit={handleCreate}
        onCancel={() => navigate("/")}
      />
    </>
  );
}
