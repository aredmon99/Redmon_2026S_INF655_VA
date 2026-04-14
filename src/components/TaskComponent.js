import React, { useState } from "react";

function TaskComponent({ tasks, deleteTask }) {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };


  const sortedTasks = [...tasks].sort((a, b) => 
    (a.taskName || "").localeCompare(b.taskName || "")
  );

  const filteredTasks = sortedTasks.filter((task) =>
    task.taskName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Task List</h2>

      <input
        type="text"
        placeholder="Search Tasks"
        value={search}
        onChange={handleSearch}
      />

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <strong>{task.taskName}</strong> - {task.taskDescription}
            
            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskComponent;