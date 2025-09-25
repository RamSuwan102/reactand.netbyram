import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const apiUrl = "https://localhost:7022/api/Employee";

  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState({
    id: "",
    tittle: "",
    description: "",
    iscompleted: false,
    duedate: "",
  });
  const [editing, setEditing] = useState(false);

  // Bootstrap modal toggle
  const [showModal, setShowModal] = useState(false);

  // Fetch employees
  const fetchEmployees = () => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmployee((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add / Update employee
  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editing ? "PUT" : "POST";
    const url = editing ? `${apiUrl}/${employee.id}` : apiUrl;

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    })
      .then(() => {
        fetchEmployees();
        resetForm();
        setShowModal(false);
      })
      .catch((err) => console.error("Error saving:", err));
  };

  // Delete employee
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then(() => fetchEmployees())
        .catch((err) => console.error("Error deleting:", err));
    }
  };

  // Edit employee
  const handleEdit = (emp) => {
    setEmployee(emp);
    setEditing(true);
    setShowModal(true);
  };

  // Reset form
  const resetForm = () => {
    setEmployee({
      id: "",
      tittle: "",
      description: "",
      iscompleted: false,
      duedate: "",
    });
    setEditing(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee Management</h2>

      {/* Employee Table */}
      <div className="card shadow">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Employee List</h5>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
          >
            + Add Employee
          </button>
        </div>
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Tittle</th>
                <th>Description</th>
                <th>Is Completed</th>
                <th>Due Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.tittle}</td>
                    <td>{emp.description}</td>
                    <td>
                      {emp.iscompleted ? (
                        <span className="badge bg-success">Yes</span>
                      ) : (
                        <span className="badge bg-danger">No</span>
                      )}
                    </td>
                    <td>{emp.duedate ? emp.duedate.slice(0, 10) : "-"}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(emp.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-3">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editing ? "Edit Employee" : "Add Employee"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {!editing && (
                    <div className="mb-3">
                      <label className="form-label">ID</label>
                      <input
                        type="number"
                        className="form-control"
                        name="id"
                        value={employee.id}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label">Tittle</label>
                    <input
                      type="text"
                      className="form-control"
                      name="tittle"
                      value={employee.tittle}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      value={employee.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      name="iscompleted"
                      checked={employee.iscompleted}
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Is Completed</label>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Due Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="duedate"
                      value={employee.duedate}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editing ? "Update" : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
