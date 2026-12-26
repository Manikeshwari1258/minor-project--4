
function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <div className="task-details">
        <h3>{task.title}</h3>

        <p>
          Status: {task.completed ? "Completed" : "Pending"}
        </p>

        {task.dueDate && <p>Due: {task.dueDate}</p>}
      </div>

      <button onClick={() => editTask(task.id)}>
        Edit
      </button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
