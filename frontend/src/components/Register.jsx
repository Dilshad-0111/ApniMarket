import { useState } from "react";
import API from "../api";

const initialForm = { name: "", email: "", password: "" };

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-3 " +
  "transition focus:border-blue-500 focus:outline-none focus:ring-2 " +
  "focus:ring-blue-500";

export default function Register() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange({ target: { name, value } }) {
    setFormData((previous) => ({ ...previous, [name]: value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setError("");
    setSuccess("");

    const name = formData.name.trim();

    if (!name) {
      setError("Please enter your full name.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { data } = await API.post("/user/register", {
        name,
        email: formData.email.trim(),
        password: formData.password,
      });

      setSuccess(data?.message || "Registration successful.");
      setFormData(initialForm);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Could not register. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-800 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          Register
        </h1>

        <fieldset disabled={isSubmitting} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              aria-describedby="password-help"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className={inputClass}
              minLength={8}
              required
            />
            <p id="password-help" className="mt-2 text-sm text-gray-600">
              Use at least 8 characters, including uppercase, lowercase, a
              number, and a special character.
            </p>
          </div>

          {error && (
            <p role="alert" className="whitespace-pre-line text-sm text-red-700">
              {error.trim()}
            </p>
          )}

          {success && (
            <p role="status" className="text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Registering…" : "Register"}
          </button>
        </fieldset>
      </form>
    </div>
  );
}