"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Task {
  id: number;
  title: string;
  description: string;
  is_completed: boolean;
  owner_id: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:8000/api/v1/tasks/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        router.push("/login");
      }
    }
  };

  useEffect(() => {
    setIsMounted(true);
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      fetchTasks();
    }
  }, [router]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        "http://localhost:8000/api/v1/tasks/",
        { title: newTaskTitle, description: newTaskDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTaskTitle("");
      setNewTaskDescription("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTaskCompletion = async (task: Task) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:8000/api/v1/tasks/${task.id}`,
        { is_completed: !task.is_completed },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (taskId: number) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:8000/api/v1/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">TaskFlow Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            router.push("/");
          }}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </header>
      <main className="p-8 max-w-4xl mx-auto flex flex-col gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Create a Task</h2>
          <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Task Title"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="w-full p-2 border rounded text-gray-900"
              required
            />
            <textarea
              placeholder="Description (Optional)"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              className="w-full p-2 border rounded text-gray-900"
            />
            <button type="submit" className="w-full sm:w-auto self-start bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
              Add Task
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Your Tasks</h2>
          {tasks.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">You have no tasks yet. Create one above!</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {tasks.map((task) => (
                <li key={task.id} className="flex justify-between items-center p-4 border rounded dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={task.is_completed}
                      onChange={() => toggleTaskCompletion(task)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    <div className={task.is_completed ? "line-through text-gray-400" : "text-gray-900 dark:text-gray-100"}>
                      <h3 className="font-semibold text-lg">{task.title}</h3>
                      {task.description && <p className="text-sm">{task.description}</p>}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 font-semibold"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
