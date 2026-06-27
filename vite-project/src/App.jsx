import { useState } from "react";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filter, setFilter] = useState("");
  const [leaveList, setLeaveList] = useState([]);

  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employee: "Manoj",
      reason: "Vacation",
      fromDate: "2025-06-20",
      toDate: "2025-06-22",
      status: "Approved",
    },
    {
      id: 2,
      employee: "Jeeva",
      reason: "Medical Leave",
      fromDate: "2025-06-25",
      toDate: "2025-06-27",
      status: "Pending",
    },
     {
      id: 3,
      employee: "kalai",
      reason: "family problem",
      fromDate: "2025-06-29",
      toDate: "2025-06-30",
      status: "pending",
    },
   {
      id: 4,
      employee: "Balaji",
      reason: "Headache",
      fromDate: "2025-07-10",
      toDate: "2025-07-12",
      status: "pending",
    },
    {
      id: 5,
      employee: "Kishore",
      reason: "for passport verification",
      fromDate: "2025-07-15",
      toDate: "2025-07-16",
      status: "pending",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee || !reason) {
      alert("Please fill all fields");
      return;
    }

    const newLeave = {
      employee,
      reason,
      status,
    };

    setLeaveList([...leaveList, newLeave]);

    setEmployee("");
    setReason("");
    setStatus("Pending");
  };

  const filteredLeaves = leaveList.filter((leave) =>
    leave.employee.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Employee Name"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
        />

        <input
          type="text"
          placeholder="Reason for Leave"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

        <button type="submit">Apply Leave</button>
      </form>

      <input
        className="filter"
        type="text"
        placeholder="Filter by Employee"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <h2>Leave History</h2>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeaves.length === 0 ? (
            <tr>
              <td colSpan="3">No Leave Requests</td>
            </tr>
          ) : (
            filteredLeaves.map((leave, index) => (
              <tr key={index}>
                <td>{leave.employee}</td>
                <td>{leave.reason}</td>
                <td
                  className={
                    leave.status === "Approved"
                      ? "approved"
                      : leave.status === "Rejected"
                      ? "rejected"
                      : "pending"
                  }
                >
                  {leave.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;