import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthProvider.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, LogOut, CheckCircle, Search, Edit2, User, X, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const headers = { Authorization: `Bearer ${token}` };

  // Fetch tasks with search query
  const fetchTasks = async (query = "") => {
    try {
      // Pass search query to backend
      const res = await api.get(`/tasks?search=${query}`, { headers });
      setTasks(res.data);
    } catch (err) { console.error(err); }
  };

  // Debounce search
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchTasks(search);
    }, 500); // Wait 500ms after typing stops
    return () => clearTimeout(delayDebounce);
  }, [search]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const res = await api.post("/tasks", { title: newTask }, { headers });
    setTasks([...tasks, res.data]);
    setNewTask("");
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`, { headers });
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const startEditing = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async (id) => {
    await api.put(`/tasks/${id}`, { title: editTitle }, { headers });
    setTasks(tasks.map(t => t._id === id ? { ...t, title: editTitle } : t));
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            TaskFlow
          </h1>
          <div className="flex gap-4">
            <button onClick={() => navigate('/profile')} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
              <User size={18} /> <span className="hidden sm:inline">Profile</span>
            </button>
            <button onClick={logout} className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
              <LogOut size={18} /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto mt-10 p-4">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input 
            placeholder="Search tasks..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>

        {/* Add Task */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
          <form onSubmit={addTask} className="flex gap-3">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="What needs to be done?"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-medium shadow-md transition-colors">
              <Plus size={24} />
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence>
            {tasks.map((t) => (
              <motion.div
                key={t._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="group flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                {editingId === t._id ? (
                  // Edit Mode
                  <div className="flex-1 flex gap-2">
                    <input 
                      value={editTitle} 
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="flex-1 border-b-2 border-blue-500 focus:outline-none px-2"
                      autoFocus
                    />
                    <button onClick={() => saveEdit(t._id)} className="text-green-600 p-2"><Save size={18}/></button>
                    <button onClick={() => setEditingId(null)} className="text-gray-400 p-2"><X size={18}/></button>
                  </div>
                ) : (
                  // View Mode
                  <>
                    <div className="flex items-center gap-3 overflow-hidden">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <span className="text-gray-700 font-medium truncate">{t.title}</span>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEditing(t)} className="text-gray-400 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteTask(t._id)} className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}