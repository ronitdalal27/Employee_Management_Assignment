import React from "react";
import { deleteEmployee } from "../api";

export default function EmployeeList({ employees, onEdit, onDeleted }) {
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await deleteEmployee(id);
      onDeleted();
    } catch (err) {
      alert("Delete failed: " + (err.message || ""));
    }
  };

  if (!employees || employees.length === 0) {
    return <div>No employees found.</div>;
  }

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Mobile</th>
          <th>Email</th>
          <th>Position</th>
          <th>Salary</th>
          <th style={{ width: 140 }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id ?? emp._id}>
            <td>{emp.name}</td>
            <td>{emp.mobile}</td>
            <td>{emp.email}</td>
            <td>{emp.position}</td>
            <td>{emp.salary != null ? emp.salary : "-"}</td>
            <td>
              <button className="btn" onClick={() => onEdit({ ...emp, id: emp.id ?? emp._id })}>
                Edit
              </button>
              <button className="btn danger" onClick={() => handleDelete(emp.id ?? emp._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
