import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthProvider.jsx";

export default function Dashboard() {
  const { token, logout } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // fetch tasks
  const fetchTasks = async () => {
    const res = await api.get("/tasks", { headers });
    setTasks(res.data);
  };

  // add task
  const addTask = async () => {
    await api.post(
      "/tasks",
      { title },
      { headers }
    );
    setTitle("");
    fetchTasks();
  };

  // delete task
  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`, { headers });
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-10 max-w-xl mx-auto">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Tasks Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 flex-1"
          placeholder="New task..."
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((t) => (
          <li
            key={t._id}
            className="flex justify-between bg-gray-100 p-2 rounded"
          >
            {t.title}
            <button
              onClick={() => deleteTask(t._id)}
              className="text-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}