// Default values for the create/edit form.
export const emptyFormData = {
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  city: "",
  companyName: "",
};

// Converts a full user object (as returned by the API) into the flat
// shape the form works with.
export function userToFormData(user) {
  return {
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
    website: user.website,
    city: user.address?.city ?? "",
    companyName: user.company?.name ?? "",
  };
}
