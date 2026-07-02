/**
 * Filtering + sorting controls. Fully controlled by the parent —
 * changing any control triggers a refetch with the new query params.
 */
export default function FilterBar({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="filter-bar" role="toolbar" aria-label="Filter and sort tasks">
      <div className="filter-group">
        <label htmlFor="filter-status">Status</label>
        <select id="filter-status" value={filters.status} onChange={set('status')}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-priority">Priority</label>
        <select id="filter-priority" value={filters.priority} onChange={set('priority')}>
          <option value="">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-by">Sort by</label>
        <select id="sort-by" value={filters.sort} onChange={set('sort')}>
          <option value="createdAt">Created</option>
          <option value="dueDate">Due date</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-order">Order</label>
        <select id="sort-order" value={filters.order} onChange={set('order')}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </div>
    </div>
  );
}
