import React, {useState} from "react";


function TaskComponent({ tasks, deleteTask }) {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleSort = () => {
    tasks.sort((a, b) => a.name.localeCompare(b.name));
  };

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(search.toLowerCase())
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
        {filteredTasks.map((task, index) => (
          <li key={index}>
            <strong>{task.name}</strong> - {task.description}
            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <button onClick={handleSort}>Sort by Name</button>
    </div>
  );
}

export default TaskComponent;