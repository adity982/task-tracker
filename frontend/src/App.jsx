import { useState, useEffect, useCallback } from 'react';
import * as api from './api/tasks';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Toast from './components/Toast';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null); // task being edited, or null
  const [toast, setToast] = useState(null); // { message, type }
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    sort: 'createdAt',
    order: 'desc',
  });

  const notify = (message, type = 'success') => setToast({ message, type, id: Date.now() });

  // Load tasks whenever filters change
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.fetchTasks(filters);
      setTasks(res.data);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ----- CRUD handlers: update local state so the UI changes instantly, no refresh -----

  const handleCreate = async (taskData) => {
    const res = await api.createTask(taskData);
    setTasks((prev) => [res.data, ...prev]);
    notify('Task created');
  };

  const handleUpdate = async (id, updates) => {
    const res = await api.updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    setEditingTask(null);
    notify('Task updated');
  };

  const handleToggleStatus = async (task) => {
    const next = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const res = await api.updateTask(task._id, { ...task, status: next });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data : t)));
      notify(next === 'completed' ? 'Task completed 🎉' : 'Task reopened');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
      notify('Task deleted');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">TaskDeck</h1>
          <p className="app-subtitle">
            {tasks.length === 0
              ? 'Nothing on deck'
              : `${completedCount} of ${tasks.length} tasks completed`}
          </p>
        </div>
        <div className="progress-ring" aria-hidden="true">
          <svg viewBox="0 0 44 44" width="44" height="44">
            <circle className="ring-bg" cx="22" cy="22" r="18" />
            <circle
              className="ring-fill"
              cx="22"
              cy="22"
              r="18"
              strokeDasharray={`${
                tasks.length ? (completedCount / tasks.length) * 113 : 0
              } 113`}
            />
          </svg>
        </div>
      </header>

      <main className="layout">
        <section className="panel" aria-label="Task form">
          <TaskForm
            key={editingTask ? editingTask._id : 'new'}
            editingTask={editingTask}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onCancelEdit={() => setEditingTask(null)}
          />
        </section>

        <section aria-label="Task list">
          <FilterBar filters={filters} onChange={setFilters} />
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        </section>
      </main>

      {toast && <Toast key={toast.id} {...toast} onDone={() => setToast(null)} />}
    </div>
  );
}
