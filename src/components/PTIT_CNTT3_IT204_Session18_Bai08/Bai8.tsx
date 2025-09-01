import React, { useReducer, useEffect, useState } from "react";

interface Task {
  id: number;
  text: string;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "REMOVE"; payload: number }
  | { type: "SET"; payload: Task[] };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      if (!action.payload.trim()) return state;
      return [...state, { id: Date.now(), text: action.payload }];
    case "REMOVE":
      return state.filter((task) => task.id !== action.payload);
    case "SET":
      return action.payload;
    default:
      return state;
  }
}

export default function TodoApp() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null); // công việc đang chờ xác nhận xóa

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

  const confirmDelete = () => {
    if (taskToDelete) {
      dispatch({ type: "REMOVE", payload: taskToDelete.id });
      setTaskToDelete(null);
    }
  };

  const cancelDelete = () => {
    setTaskToDelete(null);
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
            overflow: "hidden",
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
                borderBottom: index === tasks.length - 1 ? "none" : "1px solid #eee",  // Khi không có công việc thì không có dòng dưới
              }}
            >
              <span>{task.text}</span>
              <button
                onClick={() => setTaskToDelete(task)}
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

      {taskToDelete && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
              textAlign: "center",
            }}
          >
            <p>Bạn có chắc chắn muốn xóa công việc "{taskToDelete.text}"?</p>
            <div style={{ marginTop: "15px", display: "flex", justifyContent: "space-around" }}>
              <button
                onClick={confirmDelete}
                style={{
                  background: "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                }}
              >
                Ok
              </button>
              <button
                onClick={cancelDelete}
                style={{
                  background: "#bdc3c7",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
