
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CircleCheck,
  Clock,
  Folder,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import API from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState({});
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [modalType, setModalType] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const emptyProject = {
    name: "",
    description: "",
    status: "Active",
  };

  const emptyTask = {
    title: "",
    description: "",
    project: "",
    dueDate: "",
    priority: "Medium",
    status: "Todo",
  };

  const [projectForm, setProjectForm] = useState(emptyProject);
  const [taskForm, setTaskForm] = useState(emptyTask);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      const [projectResponse, taskResponse] = await Promise.all([
        API.get("/projects"),
        API.get("/tasks"),
      ]);

      const fetchedProjects = projectResponse.data.projects || [];

      setProjects(fetchedProjects);
      setTasks(taskResponse.data.tasks || []);

      setTaskForm((previous) => ({
        ...previous,
        project: fetchedProjects.some(
          (project) => project._id === previous.project
        )
          ? previous.project
          : fetchedProjects[0]?._id || "",
      }));

      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setUser(savedUser);
    fetchDashboardData();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Open create project modal
  const openProjectModal = () => {
    setEditingId(null);
    setProjectForm(emptyProject);
    setMessage("");
    setModalType("project");
  };

  // Open edit project modal
  const openEditProject = (project) => {
    setEditingId(project._id);

    setProjectForm({
      name: project.name,
      description: project.description || "",
      status: project.status,
    });

    setMessage("");
    setModalType("project");
  };

  // Save project (create or update)
  const handleSaveProject = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/projects/${editingId}`, projectForm);
        setMessage("Project updated successfully!");
      } else {
        await API.post("/projects", projectForm);
        setMessage("Project created successfully!");
      }

      setModalType("");
      setEditingId(null);
      setProjectForm(emptyProject);

      await fetchDashboardData();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to save project."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete project
  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmed) return;

    try {
      await API.delete(`/projects/${project._id}`);
      setMessage("Project deleted successfully!");
      await fetchDashboardData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete project."
      );
    }
  };

  // Open create task modal
  const openTaskModal = () => {
    if (projects.length === 0) {
      setMessage("Create a project before adding tasks.");
      return;
    }

    setEditingId(null);

    setTaskForm({
      ...emptyTask,
      project: projects[0]._id,
    });

    setMessage("");
    setModalType("task");
  };

  // Open edit task modal
  const openEditTask = (task) => {
    setEditingId(task._id);

    setTaskForm({
      title: task.title,
      description: task.description || "",
      project: task.project?._id || "",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
      priority: task.priority,
      status: task.status,
    });

    setMessage("");
    setModalType("task");
  };

  // Save task (create or update)
  const handleSaveTask = async (e) => {
    e.preventDefault();

    if (!taskForm.project) {
      setMessage("Please select a project.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const payload = {
        ...taskForm,
        dueDate: taskForm.dueDate || null,
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, payload);
        setMessage("Task updated successfully!");
      } else {
        await API.post("/tasks", payload);
        setMessage("Task created successfully!");
      }

      setModalType("");
      setEditingId(null);
      setTaskForm(emptyTask);

      await fetchDashboardData();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to save task."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete task
  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) return;

    try {
      await API.delete(`/tasks/${task._id}`);
      setMessage("Task deleted successfully!");
      await fetchDashboardData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete task."
      );
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">DevTrack.</div>

        <p className="sidebar-label">WORKSPACE</p>

        <div className="nav-link active">
          <LayoutDashboard size={18} />
          Dashboard
        </div>

        <div className="nav-link">
          <FolderKanban size={18} />
          Projects
        </div>

        <div className="nav-link">
          <CheckSquare size={18} />
          Tasks
        </div>

        <div className="sidebar-bottom">
          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main dashboard */}
      <main className="dashboard-main">

        <header className="topbar">
          <div>
            <h1>
              Welcome back, {user.name || "User"} 👋
            </h1>
            <p>
              Here's what's happening with your projects today.
            </p>
          </div>

          <div className="user-profile">
            <div className="avatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <div className="user-name">
                {user.name || "User"}
              </div>
              <div className="user-role">Developer</div>
            </div>
          </div>
        </header>

        {error && (
          <div className="error-message">{error}</div>
        )}

        {message && !modalType && (
          <div className="success-message">{message}</div>
        )}

        {/* Statistics */}
        <section>
          <div className="section-heading">
            <h2>Overview</h2>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                Total Projects
                <span className="stat-icon">
                  <FolderKanban size={19} />
                </span>
              </div>
              <div className="stat-number">{projects.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Total Tasks
                <span className="stat-icon">
                  <CheckSquare size={19} />
                </span>
              </div>
              <div className="stat-number">{tasks.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Completed Tasks
                <span className="stat-icon">
                  <CircleCheck size={19} />
                </span>
              </div>
              <div className="stat-number">{completedTasks}</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Pending Tasks
                <span className="stat-icon">
                  <Clock size={19} />
                </span>
              </div>
              <div className="stat-number">{pendingTasks}</div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section>
          <div className="section-heading">
            <h2>My Projects</h2>

            <button
              className="primary-button"
              onClick={openProjectModal}
            >
              <Plus size={17} />
              New Project
            </button>
          </div>

          {projects.length === 0 ? (
            <div className="empty-state">
              No projects yet. Create your first project!
            </div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <div className="project-card" key={project._id}>
                  <div className="card-actions">
                    <button
                      className="icon-button"
                      title="Edit project"
                      onClick={() => openEditProject(project)}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="icon-button delete-icon"
                      title="Delete project"
                      onClick={() => handleDeleteProject(project)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <Folder size={22} color="#a78bfa" />

                  <h3>{project.name}</h3>

                  <p>
                    {project.description || "No description available."}
                  </p>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Tasks */}
        <section>
          <div className="section-heading">
            <h2>Recent Tasks</h2>

            <button
              className="primary-button"
              onClick={openTaskModal}
              disabled={projects.length === 0}
            >
              <Plus size={17} />
              New Task
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">
              No tasks yet. Create your first task!
            </div>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-card" key={task._id}>
                  <div>
                    <h3>{task.title}</h3>

                    <p>
                      {task.project?.name || "Unknown Project"}
                    </p>

                    <p>
                      {task.description || "No description"}
                    </p>

                    {task.dueDate && (
                      <p>
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <div className="task-actions">
                    <div className="task-tags">
                      <span
                        className={`tag priority-${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>

                      <span className="tag">{task.status}</span>
                    </div>

                    <div className="card-actions">
                      <button
                        className="icon-button"
                        title="Edit task"
                        onClick={() => openEditTask(task)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="icon-button delete-icon"
                        title="Delete task"
                        onClick={() => handleDeleteTask(task)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Project modal */}
      {modalType === "project" && (
        <div className="modal-overlay">
          <div className="project-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Project" : "Create New Project"}
                </h2>
                <p>Manage your project details.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setModalType("")}
                type="button"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSaveProject}>
              <label htmlFor="project-name">Project Name</label>

              <input
                id="project-name"
                name="name"
                value={projectForm.name}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    name: e.target.value,
                  })
                }
                minLength={2}
                maxLength={100}
                required
              />

              <label htmlFor="project-description">Description</label>

              <textarea
                id="project-description"
                name="description"
                value={projectForm.description}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    description: e.target.value,
                  })
                }
                maxLength={1000}
                rows={4}
              />

              <label htmlFor="project-status">Status</label>

              <select
                id="project-status"
                value={projectForm.status}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    status: e.target.value,
                  })
                }
              >
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setModalType("")}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task modal */}
      {modalType === "task" && (
        <div className="modal-overlay">
          <div className="project-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Task" : "Create New Task"}
                </h2>
                <p>Manage your task details.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setModalType("")}
                type="button"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSaveTask}>
              <label htmlFor="task-title">Task Title</label>

              <input
                id="task-title"
                value={taskForm.title}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    title: e.target.value,
                  })
                }
                maxLength={100}
                required
              />

              <label htmlFor="task-description">Description</label>

              <textarea
                id="task-description"
                value={taskForm.description}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    description: e.target.value,
                  })
                }
                rows={3}
              />

              <label htmlFor="task-project">Project</label>

              <select
                id="task-project"
                value={taskForm.project}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    project: e.target.value,
                  })
                }
                required
              >
                <option value="">Choose a project</option>

                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>

              <label htmlFor="task-date">Due Date</label>

              <input
                id="task-date"
                type="date"
                value={taskForm.dueDate}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    dueDate: e.target.value,
                  })
                }
              />

              <label htmlFor="task-priority">Priority</label>

              <select
                id="task-priority"
                value={taskForm.priority}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    priority: e.target.value,
                  })
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <label htmlFor="task-status">Status</label>

              <select
                id="task-status"
                value={taskForm.status}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    status: e.target.value,
                  })
                }
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setModalType("")}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;
