const BASE = "http://localhost:8080/api/employees";

async function handleResponse(res) {
  const contentType = res.headers.get("content-type");
  let body = null;
  if (contentType && contentType.indexOf("application/json") !== -1) {
    body = await res.json();
  } else {
    body = await res.text();
  }
  if (!res.ok) {
    const err = new Error(body && body.error ? body.error : res.statusText);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

export async function fetchEmployees() {
  const res = await fetch(BASE);
  return handleResponse(res);
}

export async function getEmployee(id) {
  const res = await fetch(`${BASE}/${id}`);
  return handleResponse(res);
}

export async function createEmployee(employee) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return handleResponse(res);
}

export async function updateEmployee(id, employee) {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return handleResponse(res);
}

export async function deleteEmployee(id) {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (res.status === 204) return null;
  return handleResponse(res);
}
