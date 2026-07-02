import { useState } from 'react';

const EMPTY = { title: '', description: '', status: 'pending', priority: 'medium', dueDate: '' };

/**
 * Handles both "create" and "edit" modes.
 * Client-side validation mirrors the Mongoose schema rules so users
 * get instant feedback; the server re-validates as the source of truth.
 */
export default function TaskForm({ editingTask, onCreate, onUpdate, onCancelEdit }) {
  const isEditing = Boolean(editingTask);

  const [form, setForm] = useState(
    isEditing
      ? {
          title: editingTask.title,
          description: editingTask.description || '',
          status: editingTask.status,
          priority: editingTask.priority,
          dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
        }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    const title = form.title.trim();
    if (!title) errs.title = 'Title is required';
    else if (title.length < 3) errs.title = 'Title must be at least 3 characters';
    else if (title.length > 100) errs.title = 'Title cannot exceed 100 characters';

    if (form.description.length > 500) errs.description = 'Description cannot exceed 500 characters';

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the field's error as soon as the user starts fixing it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null,
    };

    setSubmitting(true);
    try {
      if (isEditing) {
        await onUpdate(editingTask._id, payload);
      } else {
        await onCreate(payload);
        setForm(EMPTY);
      }
      setErrors({});
    } catch (err) {
      setErrors({ server: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="task-form">
      <h2 className="form-heading">{isEditing ? 'Edit task' : 'New task'}</h2>

      <div className="field">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Finish the API integration"
          maxLength={100}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details…"
          maxLength={500}
        />
        <span className="char-count">{form.description.length}/500</span>
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="dueDate">Due date</label>
        <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
      </div>

      {errors.server && <p className="field-error server-error">{errors.server}</p>}

      <div className="form-actions">
        <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
          {submitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add task'}
        </button>
        {isEditing && (
          <button className="btn btn-ghost" onClick={onCancelEdit} disabled={submitting}>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
