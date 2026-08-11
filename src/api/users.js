const BASE_URL = "https://jsonplaceholder.typicode.com";

// Custom error so components can distinguish "API said no" from
// "network died" and show a message that actually helps the user.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function handleResponse(res) {
  if (!res.ok) {
    throw new ApiError(`Request failed with status ${res.status}`, res.status);
  }
  return res.json();
}

// Wraps fetch with a friendlier error for offline / DNS / CORS failures,
// which reject before a Response ever exists.
async function safeFetch(input, init) {
  try {
    return await fetch(`${BASE_URL}${input}`, init);
  } catch {
    throw new ApiError(
      "Couldn't reach the server. Check your connection and try again."
    );
  }
}

export async function fetchUsers() {
  const res = await safeFetch("/users");
  return handleResponse(res);
}

export async function fetchUser(id) {
  const res = await safeFetch(`/users/${id}`);
  return handleResponse(res);
}

// JSONPlaceholder doesn't persist writes — it echoes back a plausible
// response so the UI can behave as if the change happened. We build a
// full user object locally so the rest of the app doesn't need to know
// that distinction.
function formToUserShape(form, id) {
  return {
    id,
    name: form.name,
    username: form.username,
    email: form.email,
    phone: form.phone,
    website: form.website,
    address: {
      street: "",
      suite: "",
      city: form.city,
      zipcode: "",
      geo: { lat: "0", lng: "0" },
    },
    company: {
      name: form.companyName,
      catchPhrase: "",
      bs: "",
    },
  };
}

export async function createUser(form) {
  const res = await safeFetch("/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  const data = await handleResponse(res);
  // The fake API always returns id 11 regardless of how many users exist.
  // Use a timestamp-based id instead so multiple locally-created users
  // don't collide with each other or with real users in the list.
  const id = data.id && data.id !== 11 ? data.id : Date.now();
  return formToUserShape(form, id);
}

export async function updateUser(id, form) {
  const res = await safeFetch(`/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  await handleResponse(res);
  return formToUserShape(form, id);
}

export async function deleteUser(id) {
  const res = await safeFetch(`/users/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new ApiError(`Failed to delete user ${id}`, res.status);
  }
}
