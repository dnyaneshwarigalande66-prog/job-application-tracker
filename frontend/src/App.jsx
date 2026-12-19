
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5001/api/job-applications";

function App() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    company: "",
    jobTitle: "",
    status: "Applied",
    appliedDate: "",
    notes: ""
  });

  const filteredApplications =
    statusFilter === "All"
      ? applications
      : applications.filter((application) => application.status === statusFilter);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error();
      setApplications(await response.json());
      setError("");
    } catch (error) {
      setError(
        error instanceof TypeError
          ? "Could not reach the backend. Make sure the server is running."
          : "Could not load applications."
      );
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) throw new Error();

      setForm({
        company: "",
        jobTitle: "",
        status: "Applied",
        appliedDate: "",
        notes: ""
      });

      await loadApplications();
    } catch (error) {
      setError(
        error instanceof TypeError
          ? "Could not reach the backend. Make sure the server is running."
          : "Could not save the application."
      );
    }
  }

    async function updateStatus(id, status) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      if (!response.ok) throw new Error();

      await loadApplications();
    } catch (error) {
      setError(
        error instanceof TypeError
          ? "Could not reach the backend. Make sure the server is running."
          : "Could not update the status."
      );
    }
  }

    async function deleteApplication(id) {
    if (!window.confirm("Delete this application?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error();

      await loadApplications();
    } catch (error) {
      setError(
        error instanceof TypeError
          ? "Could not reach the backend. Make sure the server is running."
          : "Could not delete the application."
      );
    }
  }
  return (
    
    <main>
      <h1>Job Application Tracker</h1>

      <form onSubmit={handleSubmit}>
        <h2>Add application</h2>

        <input
          name="company"
          placeholder="Company name"
          value={form.company}
          onChange={handleChange}
          required
        />

        <input
          name="jobTitle"
          placeholder="Job title"
          value={form.jobTitle}
          onChange={handleChange}
          required
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <input
          type="date"
          name="appliedDate"
          value={form.appliedDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <button type="submit">Save application</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <h2>Applications</h2>
      <button onClick={loadApplications}>Load applications</button>

      <label>
        Filter by status:{" "}
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </label>

      {filteredApplications.map((app) => (
        <div key={app._id}>
          <p>{app.company} — {app.jobTitle}</p>

          <label>
            Status:{" "}
            <select
              value={app.status}
              onChange={(event) =>
                updateStatus(app._id, event.target.value)
              }
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </label>

          <button onClick={() => deleteApplication(app._id)}>
            Delete
          </button>
        </div>
      ))}

    </main>
  );
}

export default App;