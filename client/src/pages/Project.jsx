import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../services/api";

export default function Project() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks/${id}`);
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch tasks error:", err);
      setError("Unable to load tasks.");
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      await API.post("/tasks", { title, projectId: id });
      setTitle("");
      fetchTasks();
    } catch (err) {
      setError("Unable to add task.");
    }
  };

  const updateStatus = async (taskId) => {
    try {
      await API.put(`/tasks/${taskId}`, { status: "completed" });
      fetchTasks();
    } catch (err) {
      console.error("Update task error:", err);
      setError("Unable to update task status.");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchTasks();
  }, [id, navigate]);

  return (
    <div className="page project-page">
      <div className="dashboard-header">
        <div>
          <h1>Project Tasks</h1>
          <p>Keep track of tasks and mark work as completed.</p>
        </div>
        <Link className="button button-outline" to="/dashboard">
          Back to projects
        </Link>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="card action-card">
        <div className="action-input">
          <input
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="button button-primary" onClick={addTask}>
            Add task
          </button>
        </div>
      </div>

      <div className="task-grid">
        {tasks.length ? (
          tasks.map((task) => (
            <div key={task._id} className={`card task-card ${task.status === "completed" ? "done" : "pending"}`}>
              <div>
                <h2>{task.title}</h2>
                <p>Status: <strong>{task.status}</strong></p>
              </div>
              <button
                className="button button-secondary"
                onClick={() => updateStatus(task._id)}
                disabled={task.status === "completed"}
              >
                {task.status === "completed" ? "Completed" : "Mark done"}
              </button>
            </div>
          ))
        ) : (
          <div className="card empty-card">
            <p>No tasks yet. Add your first task to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
