import React, { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';


function Crud() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    isCompleted: false,
    dueDate: "",
  });

  // Fetch tasks from API
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("https://localhost:7022/api/Employee"); // change API URL
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewTask((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addTask = async () => {
    if (!newTask.title.trim()) return;
    try {
      const res = await axios.post("https://localhost:7022/api/Employee", newTask);
      setTasks([...tasks, res.data]); // Add new task to list
      setNewTask({ title: "", description: "", isCompleted: false, dueDate: "" });
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Task Manager</h2>

      {/* Add Task Form */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="mb-3">Add New Task</h5>
        <div className="mb-3">
          <input
            type="text"
            name="title"
            className="form-control"
            placeholder="Task Title"
            value={newTask.title}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <textarea
            name="description"
            className="form-control"
            placeholder="Task Description"
            value={newTask.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="mb-3">
          <input
            type="date"
            name="dueDate"
            className="form-control"
            value={newTask.dueDate}
            onChange={handleChange}
          />
        </div>
        <div className="form-check mb-3">
          <input
            type="checkbox"
            name="isCompleted"
            className="form-check-input"
            checked={newTask.isCompleted}
            onChange={handleChange}
          />
          <label className="form-check-label">Completed</label>
        </div>
        <button className="btn btn-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* Task Table */}
      <table className="table table-bordered table-striped shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Completed</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>
                  {task.isCompleted ? (
                    <span className="badge bg-success">Yes</span>
                  ) : (
                    <span className="badge bg-danger">No</span>
                  )}
                </td>
                <td>{new Date(task.dueDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No tasks found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Crud;
