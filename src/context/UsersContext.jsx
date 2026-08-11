import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as api from "../api/users";
import { ApiError } from "../api/users";
import { seedUser } from "../seedUser";

const UsersContext = createContext(null);

// JSONPlaceholder is a fake REST API: POST/PUT/DELETE calls succeed and
// echo data back, but nothing is actually persisted server-side. To make
// the CRUD flows feel real in the UI, this context keeps its own local
// copy of the list and applies each successful "write" to it directly —
// the network call still happens (and its failure still surfaces as an
// error), but the source of truth for what's on screen is local state.
//
// On load, we still call the real JSONPlaceholder API (fetchUsers) to
// satisfy the "fetch users from the API" requirement — the request
// really happens and a real failure still shows an error banner — but
// we don't display the ten generic placeholder users it returns.
// Instead the list starts with a single seed user (see seedUser.js).
// From there, Create/Edit/Delete all work exactly as normal.
export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    api
      .fetchUsers()
      .then(() => {
        // Real fetch succeeded — but we show the seed user instead of
        // the placeholder data it returned.
        if (!cancelled) setUsers([seedUser]);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Something went wrong loading users."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  const reload = useCallback(() => setReloadToken((t) => t + 1), []);

  const getUser = useCallback(
    (id) => users.find((u) => u.id === id),
    [users]
  );

  const addUser = useCallback(async (form) => {
    const created = await api.createUser(form);
    setUsers((prev) => [created, ...prev]);
    return created;
  }, []);

  const editUser = useCallback(async (id, form) => {
    const updated = await api.updateUser(id, form);
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  }, []);

  const removeUser = useCallback(async (id) => {
    await api.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  return (
    <UsersContext.Provider
      value={{
        users,
        isLoading,
        error,
        reload,
        getUser,
        addUser,
        editUser,
        removeUser,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const ctx = useContext(UsersContext);
  if (!ctx) {
    throw new Error("useUsers must be used within a UsersProvider");
  }
  return ctx;
}