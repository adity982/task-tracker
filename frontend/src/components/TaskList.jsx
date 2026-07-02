import TaskItem from './TaskItem';

export default function TaskList({ tasks, loading, onEdit, onDelete, onToggleStatus }) {
  if (loading) {
    return (
      <div className="task-list">
        {[1, 2, 3].map((i) => (
          <div key={i} className="task-card skeleton" aria-hidden="true" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No tasks here</p>
        <p className="empty-hint">Add a task with the form, or clear your filters.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </ul>
  );
}
