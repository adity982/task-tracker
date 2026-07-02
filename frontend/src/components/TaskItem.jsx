const STATUS_LABEL = {
  pending: 'Pending',
  'in-progress': 'In progress',
  completed: 'Completed',
};

function formatDate(iso) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function isOverdue(task) {
  return (
    task.dueDate &&
    task.status !== 'completed' &&
    new Date(task.dueDate) < new Date(new Date().toDateString())
  );
}

export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const done = task.status === 'completed';
  const overdue = isOverdue(task);

  return (
    <li className={`task-card priority-${task.priority} ${done ? 'is-done' : ''}`}>
      <button
        className={`check ${done ? 'checked' : ''}`}
        onClick={() => onToggleStatus(task)}
        aria-label={done ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
        title={done ? 'Mark as pending' : 'Mark as completed'}
      >
        {done && (
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2 6.5L4.5 9L10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="task-body">
        <div className="task-top">
          <h3 className="task-title">{task.title}</h3>
          <span className={`badge badge-${task.status}`}>{STATUS_LABEL[task.status]}</span>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`priority-tag p-${task.priority}`}>{task.priority}</span>
          {task.dueDate && (
            <span className={`due ${overdue ? 'overdue' : ''}`}>
              {overdue ? 'Overdue · ' : 'Due '}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} aria-label={`Edit "${task.title}"`}>
          Edit
        </button>
        <button
          className="icon-btn danger"
          onClick={() => onDelete(task._id)}
          aria-label={`Delete "${task.title}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
