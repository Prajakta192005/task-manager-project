import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      window.location.href = "/login";
    } else {
      fetchTasks();
    }
  }, []);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("tasks/");
      setTasks(res.data);
    } catch (err) {
      console.log(err.response?.data);
      alert("Failed to load tasks");
    }
  };

  // Add task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    try {
      await API.post("tasks/", {
        title: title,
        description: description,
        completed: false,
      });

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.log(err.response?.data);
      alert("Failed to add task");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`tasks/${id}/`);
      fetchTasks();
    } catch (err) {
      console.log(err.response?.data);
      alert("Delete failed");
    }
  };

  // Update task status
  const updateStatus = async (id, completed) => {
    try {
      await API.patch(`tasks/${id}/`, { completed });
      fetchTasks();
    } catch (err) {
      console.log(err.response?.data);
      alert("Update failed");
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("access");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Task Dashboard</h1>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Add Task */}
      <div className="add-task-card">
        <h3>Add New Task</h3>

        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task List */}
      <h3 className="tasks-title">Your Tasks</h3>

      {tasks.length === 0 && (
        <p className="empty-text">No tasks created yet</p>
      )}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-card">
            <div className="task-info">
              <strong>{task.title}</strong>
              <p>{task.description}</p>
            </div>

            <div className="task-actions">
              <select
                value={task.completed ? "Completed" : "Pending"}
                onChange={(e) =>
                  updateStatus(
                    task.id,
                    e.target.value === "Completed"
                  )
                }
              >
                <option>Pending</option>
                <option>Completed</option>
              </select>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
