import React, { useReducer } from "react";

// Initial Student List
const initialState = [
  { id: 1, name: "Alice", status: "Not Marked" },
  { id: 2, name: "Bob", status: "Not Marked" },
  { id: 3, name: "Charlie", status: "Not Marked" },
  { id: 4, name: "David", status: "Not Marked" }
];

// Reducer Function
function attendanceReducer(state, action) {
  switch (action.type) {
    case "PRESENT":
      return state.map((student) =>
        student.id === action.payload
          ? { ...student, status: "Present" }
          : student
      );

    case "ABSENT":
      return state.map((student) =>
        student.id === action.payload
          ? { ...student, status: "Absent" }
          : student
      );

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(attendanceReducer, initialState);
  const date = new Date().toISOString().split("T")[0];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Classroom Attendance</h1>

      {state.map((student) => (
        <div key={student.id} style={{ marginBottom: "10px" }}>
          <span style={{ fontWeight: "bold", marginRight: "15px" }}>
            {student.name}
          </span>

          <button
            onClick={() =>
              dispatch({ type: "PRESENT", payload: student.id })
            }
            style={{ background: "green", color: "white", marginRight: "10px" }}
          >
            Present
          </button>

          <button
            onClick={() =>
              dispatch({ type: "ABSENT", payload: student.id })
            }
            style={{ background: "red", color: "white" }}
          >
            Absent
          </button>
        </div>
      ))}

      <br />
      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

      <h2>Final Attendance</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {state
            .filter((s) => s.status !== "Not Marked")
            .map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.status}</td>
                <td>{date}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}