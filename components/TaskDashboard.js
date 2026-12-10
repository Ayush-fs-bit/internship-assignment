"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  createTask,
  deleteTask,
  subscribeToUserTasks,
  toggleTaskComplete,
  updateTask,
} from "@/lib/tasks";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

export default function TaskDashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    if (!user?.uid) return undefined;

    setLoading(true);
    setError("");

    const unsubscribe = subscribeToUserTasks(user.uid, {
      onData: (nextTasks) => {
        setTasks(nextTasks);
        setLoading(false);
        setError("");
      },
      onError: (snapshotError) => {
        setError(
          snapshotError?.message ||
            "Unable to load tasks. Check your Firestore rules and indexes."
        );
        setLoading(false);
      },
    });

    return () => unsubscribe();
  }, [user?.uid]);

  const handleCreate = async ({ title, description }) => {
    setActionError("");
    setSaving(true);
    try {
      await createTask(user.uid, { title, description });
    } catch (createError) {
      setActionError(createError.message || "Failed to create task.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async ({ title, description }) => {
    if (!editingTask) return;
    setActionError("");
    setSaving(true);
    try {
      await updateTask(editingTask.id, { title, description });
      setEditingTask(null);
    } catch (updateError) {
      setActionError(updateError.message || "Failed to update task.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (task) => {
    setActionError("");
    setBusyTaskId(task.id);
    try {
      await toggleTaskComplete(task.id, !task.completed);
    } catch (toggleError) {
      setActionError(toggleError.message || "Failed to update task status.");
    } finally {
      setBusyTaskId(null);
    }
  };

  const handleDelete = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;

    setActionError("");
    setBusyTaskId(task.id);
    try {
      await deleteTask(task.id);
      if (editingTask?.id === task.id) {
        setEditingTask(null);
      }
    } catch (deleteError) {
      setActionError(deleteError.message || "Failed to delete task.");
    } finally {
      setBusyTaskId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (logoutError) {
      setActionError(logoutError.message || "Failed to log out.");
    }
  };

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Task Manager</p>
          <h1>Hello{user.displayName ? `, ${user.displayName}` : ""}</h1>
          <p className="muted">{user.email}</p>
        </div>
        <button className="btn btn-secondary" type="button" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <h2>{editingTask ? "Edit task" : "Add a task"}</h2>
          <p className="muted">
            {editingTask
              ? "Update the selected task and save your changes."
              : "Create a new task. Changes sync instantly with Firestore."}
          </p>
        </div>

        <TaskForm
          key={editingTask?.id || "create"}
          initialValues={
            editingTask
              ? {
                  title: editingTask.title,
                  description: editingTask.description,
                }
              : null
          }
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={editingTask ? () => setEditingTask(null) : undefined}
          submitLabel={editingTask ? "Save changes" : "Add task"}
          loading={saving}
        />

        {actionError && (
          <div className="alert alert-error" role="alert">
            {actionError}
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-heading row">
          <div>
            <h2>Your tasks</h2>
            <p className="muted">
              {loading
                ? "Loading..."
                : `${tasks.length} total · ${pendingCount} pending`}
            </p>
          </div>
        </div>

        {loading && (
          <div className="status-inline">
            <div className="spinner" aria-hidden="true" />
            <p>Loading your tasks...</p>
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && tasks.length === 0 && (
          <div className="empty-state">
            <h3>No tasks yet</h3>
            <p>Add your first task above to get started.</p>
          </div>
        )}

        {!loading && !error && tasks.length > 0 && (
          <div className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onEdit={setEditingTask}
                onDelete={handleDelete}
                busy={busyTaskId === task.id}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
