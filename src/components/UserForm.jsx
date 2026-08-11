import { useState } from "react";

function validate(data) {
  const errors = {};

  if (!data.name.trim()) errors.name = "Name is required.";
  if (!data.username.trim()) errors.username = "Username is required.";

  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (data.phone && !/^[\d()+\-.\s]{6,}$/.test(data.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (data.website && /\s/.test(data.website)) {
    errors.website = "Website can't contain spaces.";
  }

  return errors;
}

// Shared by the "new user" and "edit user" pages — same fields, same
// validation, only the initial values, submit label, and submit handler
// differ between the two call sites.
export default function UserForm({ initialData, submitLabel, onSubmit, onCancel }) {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function update(key, value) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const fieldErrors = validate(data);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            className={errors.name ? "invalid" : ""}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Jane Cooper"
          />
          {errors.name && (
            <span className="error-text" id="name-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={data.username}
            onChange={(e) => update("username", e.target.value)}
            className={errors.username ? "invalid" : ""}
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? "username-error" : undefined}
            placeholder="jane.cooper"
          />
          {errors.username && (
            <span className="error-text" id="username-error">
              {errors.username}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            className={errors.email ? "invalid" : ""}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="jane@example.com"
          />
          {errors.email && (
            <span className="error-text" id="email-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={errors.phone ? "invalid" : ""}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="1-770-736-8031"
          />
          {errors.phone && (
            <span className="error-text" id="phone-error">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            value={data.website}
            onChange={(e) => update("website", e.target.value)}
            className={errors.website ? "invalid" : ""}
            aria-invalid={!!errors.website}
            aria-describedby={errors.website ? "website-error" : undefined}
            placeholder="jane.io"
          />
          {errors.website && (
            <span className="error-text" id="website-error">
              {errors.website}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            value={data.city}
            onChange={(e) => update("city", e.target.value)}
            placeholder="Gwenborough"
          />
        </div>

        <div className="field">
          <label htmlFor="companyName">Company</label>
          <input
            id="companyName"
            value={data.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder="Romaguera-Crona"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
