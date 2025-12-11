import React, { useEffect, useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import { fetchEmployees } from "./api";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadEmployees = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      setError("Failed to load employees. " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="container">
      <h1>Employee Management</h1>

      <div className="grid">
        <div className="card">
          <h2>{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>
          <EmployeeForm
            key={editingEmployee ? editingEmployee.id : "new"}
            editingEmployee={editingEmployee}
            onSaved={() => {
              setEditingEmployee(null);
              loadEmployees();
            }}
            onCancel={() => setEditingEmployee(null)}
          />
        </div>

        <div className="card wide">
          <h2>Employees</h2>
          {error && <div className="error">{error}</div>}
          {loading ? (
            <div>Loading...</div>
          ) : (
            <EmployeeList
              employees={employees}
              onEdit={(emp) => setEditingEmployee(emp)}
              onDeleted={() => loadEmployees()}
            />
          )}
        </div>
      </div>
    </div>
  );
}
