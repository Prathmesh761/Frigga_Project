import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup, error, setError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 6)
      next.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password)
      next.confirm = 'Passwords do not match.';

    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const user = await signup({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      if (user) navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="sidebar__brand-icon">
            <GraduationCap size={22} />
          </span>
          <h1>CampusPulse</h1>
          <p>Smart Campus Issue Resolution System</p>
        </div>

        <h2 className="auth-card__heading">Create a student account</h2>
        <p className="auth-card__note">
          Registration creates a student account. Administrator access is
          provisioned separately by the college.
        </p>

        {error && (
          <div className="auth-error" role="alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field__label">Full Name</span>
            <input
              type="text"
              className={`input ${fieldErrors.name ? 'input--error' : ''}`}
              placeholder="e.g. Aarav Sharma"
              value={form.name}
              onChange={(event) => setField('name', event.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              autoComplete="name"
            />
            {fieldErrors.name && (
              <span className="field__hint field__hint--error">{fieldErrors.name}</span>
            )}
          </label>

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

          <div className="form-row">
            <label className="field">
              <span className="field__label">Password</span>
              <div className="password-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`input ${fieldErrors.password ? 'input--error' : ''}`}
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(event) => setField('password', event.target.value)}
                  aria-invalid={Boolean(fieldErrors.password)}
                  autoComplete="new-password"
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

            <label className="field">
              <span className="field__label">Confirm Password</span>
              <input
                type={showPassword ? 'text' : 'password'}
                className={`input ${fieldErrors.confirm ? 'input--error' : ''}`}
                placeholder="Re-enter password"
                value={form.confirm}
                onChange={(event) => setField('confirm', event.target.value)}
                aria-invalid={Boolean(fieldErrors.confirm)}
                autoComplete="new-password"
              />
              {fieldErrors.confirm && (
                <span className="field__hint field__hint--error">
                  {fieldErrors.confirm}
                </span>
              )}
            </label>
          </div>

          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            <UserPlus size={16} />
            {submitting ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login/student">Log in</Link>
        </p>
      </div>
    </div>
  );
}
