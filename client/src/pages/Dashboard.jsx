import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      setError("Unable to load projects. Please sign in again.");
    }
  };

  const createProject = async () => {
    try {
      await API.post("/projects", { title });
      setTitle("");
      fetchProjects();
    } catch (err) {
      setError("Unable to create project.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchProjects();
  }, [navigate]);

  return (
    <div className="page dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage your active workspaces and jump into a project.</p>
        </div>
        <button className="button button-outline" onClick={logout}>
          Log out
        </button>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="card action-card">
        <div className="action-input">
          <input
            placeholder="New project name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="button button-primary" onClick={createProject}>
            Create project
          </button>
        </div>
      </div>

      <div className="project-grid">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Link key={project._id} to={`/project/${project._id}`} className="card project-card">
              <h2>{project.title}</h2>
              <p>Project ID: {project._id.slice(-6)}</p>
            </Link>
          ))
        ) : (
          <div className="card empty-card">
            <p>No projects yet. Create your first project to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
