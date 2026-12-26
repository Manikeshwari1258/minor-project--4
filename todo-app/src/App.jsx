
import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("myTasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");

  // Save tasks in browser
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = (title, dueDate) => {
    const newTask = {
      id: Date.now(),
      title,
      dueDate,
      completed: false
    };

    setTasks((previous) => [...previous, newTask]);
  };

  // Mark task completed or pending
  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  // Edit task
  const editTask = (id) => {
    const selectedTask = tasks.find((task) => task.id === id);

    const newTitle = prompt("Edit your task:", selectedTask.title);

    if (newTitle !== null && newTitle.trim() !== "") {
      setTasks((previous) =>
        previous.map((task) =>
          task.id === id
            ? { ...task, title: newTitle.trim() }
            : task
        )
      );
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="todo-container">
      <header>
        <h1>My Daily Tasks</h1>
        <p>Organize your day and achieve your goals!</p>
      </header>

      <div className="task-summary">
        <div>
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div>
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>

        <div>
          <h2>{tasks.length - completedCount}</h2>
          <p>Pending</p>
        </div>
      </div>

      <TaskForm addTask={addTask} />

      <div className="filter-buttons">
        {["All", "Completed", "Pending"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks found!</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;

