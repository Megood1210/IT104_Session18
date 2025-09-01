import React, { useReducer, useEffect, useState } from "react";

interface Task {
  id: number;
  text: string;
}

// Action types
type Action =
  | { type: "ADD"; payload: string }
  | { type: "REMOVE"; payload: number }
  | { type: "SET"; payload: Task[] };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      if (!action.payload.trim()) return state; // không thêm rỗng
      const newTask: Task = {
        id: Date.now(),
        text: action.payload,
      };
      return [...state, newTask];

    case "REMOVE":
      return state.filter((task) => task.id !== action.payload);

    case "SET":
      return action.payload;

    default:
      return state;
  }
}

export default function Bai7() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  // Load dữ liệu từ localStorage khi mount
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      dispatch({ type: "SET", payload: JSON.parse(saved) });
    }
  }, []);

  // Lưu dữ liệu xuống localStorage mỗi khi tasks thay đổi
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "ADD", payload: input });
    setInput("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      {/* Ô nhập công việc */}
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </form>
      
      {tasks.length > 0 && (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "6px",
            marginTop: "10px",
            width: "420px"
          }}
        >
          {tasks.map((task, index) => (
            <div
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 15px",
                borderBottom: index === tasks.length - 1 ? "none" : "1px solid #eee",  // Không dòng kẻ khi không có việc
              }}
            >
              <span>{task.text}</span>
              <button
                style={{
                  background: "#e74c3c",
                  border: "none",
                  color: "white",
                  padding: "6px 12px",
                  borderRadius: "6px",
                }}
              >
                Xóa
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
