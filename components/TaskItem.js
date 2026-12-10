"use client";

export default function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
  busy = false,
}) {
  return (
    <article className={`task-item ${task.completed ? "is-completed" : ""}`}>
      <div className="task-main">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={Boolean(task.completed)}
            onChange={() => onToggle(task)}
            disabled={busy}
            aria-label={`Mark "${task.title}" as ${
              task.completed ? "incomplete" : "complete"
            }`}
          />
          <span className="checkmark" aria-hidden="true" />
        </label>

        <div className="task-content">
          <h3>{task.title}</h3>
          {task.description ? <p>{task.description}</p> : null}
        </div>
      </div>

      <div className="task-actions">
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => onEdit(task)}
          disabled={busy}
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          type="button"
          onClick={() => onDelete(task)}
          disabled={busy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
