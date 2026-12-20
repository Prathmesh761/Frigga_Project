import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useIssues } from '../context/IssueContext.jsx';
import { CATEGORIES, SEVERITIES } from '../data/mockIssues.js';

const TITLE_LIMIT = 100;
const DESCRIPTION_LIMIT = 600;

const initialForm = {
  title: '',
  description: '',
  category: '',
  location: '',
  severity: '',
};

export default function ReportIssue() {
  const { addIssue } = useIssues();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Please give the issue a short title.';
    else if (form.title.trim().length < 8)
      next.title = 'The title should be at least 8 characters so it is clear.';
    if (!form.description.trim())
      next.description = 'Please describe the problem in a little detail.';
    else if (form.description.trim().length < 20)
      next.description = 'The description should be at least 20 characters.';
    if (!form.category) next.category = 'Please choose a category.';
    if (!form.location.trim()) next.location = 'Please tell us where the problem is.';
    if (!form.severity) next.severity = 'Please select how severe the issue is.';
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const created = await addIssue({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        location: form.location.trim(),
        severity: form.severity,
      });
      setSubmitted(created);
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || 'Unable to submit your report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitError('');
  };

  if (submitted) {
    return (
      <div className="page">
        <div className="card success-card">
          <span className="success-card__icon">
            <CheckCircle2 size={32} />
          </span>
          <h2>Issue reported successfully</h2>
          <p>
            Your report <strong>“{submitted.title}”</strong> has been added to the
            campus issue board. You can track its progress from My Reports.
          </p>
          <div className="success-card__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                resetForm();
                setSubmitted(null);
              }}
            >
              Report another issue
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => navigate(`/issues/${submitted.id}`)}
            >
              View issue details
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => navigate('/my-reports')}
            >
              Go to My Reports
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page page--narrow">
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-card__header">
          <h2>Report a campus issue</h2>
          <p>
            Fill in the details below. The more precise you are, the faster the
            campus team can resolve it.
          </p>
        </div>

        {submitError && (
          <div className="auth-error" role="alert">
            <AlertCircle size={16} />
            <span>{submitError}</span>
          </div>
        )}

        <label className="field">
          <span className="field__label">
            Issue Title <span className="req">*</span>
          </span>
          <input
            type="text"
            className={`input ${errors.title ? 'input--error' : ''}`}
            placeholder="e.g. Projector not working in Room 204"
            value={form.title}
            maxLength={TITLE_LIMIT}
            onChange={(event) => setField('title', event.target.value)}
            aria-invalid={Boolean(errors.title)}
          />
          <span className="field__hint">
            {errors.title || `${form.title.length}/${TITLE_LIMIT} characters`}
          </span>
        </label>

        <label className="field">
          <span className="field__label">
            Description <span className="req">*</span>
          </span>
          <textarea
            className={`input textarea ${errors.description ? 'input--error' : ''}`}
            rows={5}
            placeholder="Describe the problem, since when it has occurred, and how it affects you…"
            value={form.description}
            maxLength={DESCRIPTION_LIMIT}
            onChange={(event) => setField('description', event.target.value)}
            aria-invalid={Boolean(errors.description)}
          />
          <span className="field__hint">
            {errors.description ||
              `${form.description.length}/${DESCRIPTION_LIMIT} characters`}
          </span>
        </label>

        <div className="form-row">
          <label className="field">
            <span className="field__label">
              Category <span className="req">*</span>
            </span>
            <select
              className={`input ${errors.category ? 'input--error' : ''}`}
              value={form.category}
              onChange={(event) => setField('category', event.target.value)}
              aria-invalid={Boolean(errors.category)}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <span className="field__hint field__hint--error">{errors.category}</span>
            )}
          </label>

          <label className="field">
            <span className="field__label">
              Severity <span className="req">*</span>
            </span>
            <select
              className={`input ${errors.severity ? 'input--error' : ''}`}
              value={form.severity}
              onChange={(event) => setField('severity', event.target.value)}
              aria-invalid={Boolean(errors.severity)}
            >
              <option value="">Select severity</option>
              {SEVERITIES.map((severity) => (
                <option key={severity} value={severity}>
                  {severity}
                </option>
              ))}
            </select>
            {errors.severity && (
              <span className="field__hint field__hint--error">{errors.severity}</span>
            )}
          </label>
        </div>

        <label className="field">
          <span className="field__label">
            Campus Location <span className="req">*</span>
          </span>
          <input
            type="text"
            className={`input ${errors.location ? 'input--error' : ''}`}
            placeholder="e.g. Science Block, Room 204"
            value={form.location}
            onChange={(event) => setField('location', event.target.value)}
            aria-invalid={Boolean(errors.location)}
          />
          {errors.location && (
            <span className="field__hint field__hint--error">{errors.location}</span>
          )}
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Report'}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => navigate('/issues')}
          >
            <X size={15} />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
