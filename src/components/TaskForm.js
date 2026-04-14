import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !description) {
      alert("Please fill in all fields");
      return;
    }

    addTask({ 
      name: name, 
      desc: description 
    });

    setName("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create a New Task</h3>
      <input
        type="text"
        placeholder="Enter Task Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;