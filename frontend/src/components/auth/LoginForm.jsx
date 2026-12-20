/* eslint-disable react/prop-types */
import { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function LoginForm({
  roleLabel,
  roleIcon: RoleIcon,
  onSubmit,
  error,
  clearError,
  footer,
  buttonLabel,
}) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setFieldErrors((previous) => ({ ...previous, [key]: undefined }));
    clearError();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      nextErrors.email = 'Please enter a valid email address.';
    if (!form.password) nextErrors.password = 'Password is required.';

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({ email: form.email.trim(), password: form.password });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {error && (
        <div className="auth-error" role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field__label">Email</span>
          <input
            type="email"
            className={`input ${fieldErrors.email ? 'input--error' : ''}`}
            placeholder="you@college.edu"
            value={form.email}
            onChange={(event) => setField('email', event.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            autoComplete="email"
          />
          {fieldErrors.email && (
            <span className="field__hint field__hint--error">{fieldErrors.email}</span>
          )}
        </label>

        <label className="field">
          <span className="field__label">Password</span>
          <div className="password-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              className={`input ${fieldErrors.password ? 'input--error' : ''}`}
              placeholder="Enter your password"
              value={form.password}
              onChange={(event) => setField('password', event.target.value)}
              aria-invalid={Boolean(fieldErrors.password)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((open) => !open)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {fieldErrors.password && (
            <span className="field__hint field__hint--error">
              {fieldErrors.password}
            </span>
          )}
        </label>

        <button
          type="submit"
          className="btn btn--primary btn--block"
          disabled={submitting}
        >
          <RoleIcon size={16} />
          {submitting ? 'Signing in...' : buttonLabel || roleLabel}
        </button>
      </form>

      {footer}
    </>
  );
}

