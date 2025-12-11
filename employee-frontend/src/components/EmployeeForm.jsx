import React, { useEffect, useState } from "react";
import { createEmployee, updateEmployee } from "../api";

const empty = { name: "", mobile: "", email: "", position: "", salary: "" };

export default function EmployeeForm({ editingEmployee, onSaved, onCancel }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        id: editingEmployee.id ?? editingEmployee._id,
        name: editingEmployee.name || "",
        mobile: editingEmployee.mobile || "",
        email: editingEmployee.email || "",
        position: editingEmployee.position || "",
        salary: editingEmployee.salary?.toString() ?? "",
      });
    } else {
      setForm(empty);
    }
    setErrors({});
  }, [editingEmployee]);
  
  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Mobile must be exactly 10 digits";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Valid email is required";

    if (!form.position.trim()) e.position = "Position is required";

    if (form.salary !== "" && isNaN(Number(form.salary)))
      e.salary = "Salary must be a number";

    if (form.salary !== "" && Number(form.salary) < 0)
      e.salary = "Salary must be non-negative";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        position: form.position,
        salary: form.salary === "" ? null : Number(form.salary),
      };

      if (form.id) {
        await updateEmployee(form.id, payload);
      } else {
        await createEmployee(payload);
      }

      onSaved();
    } catch (err) {
      let msg = err.message || "Save failed";
      if (err.body && typeof err.body === "object") {
        msg = err.body.error || JSON.stringify(err.body);
      }
      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <label>
        Name
        <input
          name="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        {errors.name && <div className="field-error">{errors.name}</div>}
      </label>

      <label>
        Mobile
        <input
          name="mobile"
          value={form.mobile}
          maxLength={10}
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*$/.test(value)) {
              setForm((s) => ({ ...s, mobile: value }));
            }
          }}
        />
        {errors.mobile && <div className="field-error">{errors.mobile}</div>}
      </label>

      <label>
        Email
        <input
          name="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <div className="field-error">{errors.email}</div>}
      </label>

      
      <label>
        Position
        <input
          name="position"
          value={form.position}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
        />
        {errors.position && <div className="field-error">{errors.position}</div>}
      </label>

      <label>
        Salary
        <input
          name="salary"
          value={form.salary}
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*\.?\d*$/.test(value)) {
              setForm((s) => ({ ...s, salary: value }));
            }
          }}
        />
        {errors.salary && <div className="field-error">{errors.salary}</div>}
      </label>

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>

        <button
          type="button"
          className="btn"
          onClick={() => {
            setForm(empty);
            onCancel && onCancel();
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
