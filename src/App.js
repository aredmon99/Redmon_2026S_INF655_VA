import React, { useState } from "react";
import Greeting from "./Greeting";
import UserInfo from "./UserInfo";
import TaskComponent from "./TaskComponent";
import Counter from "./counter";
import TaskForm from "./TaskForm";

function App() {
  const [tasks, setTasks] = useState([
    { name: "Study", description: "Go over React notes" },
    { name: "Read", description: "Read 10 pages" },
    { name: "Practice Coding", description: "Work on projects" },
    { name: "Sleep", description: "Get 8 hours" },
    { name: "Read LOTR", description: "Again..." }
  ]);

  function handleAlert() {
    alert("Button was clicked!");
  }


  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };


  const deleteTask = (index) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div>
      <Greeting username="Adia" />
      <UserInfo handleClick={handleAlert} />
      <Counter />
      <TaskForm addTask={addTask} />
      <TaskComponent tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;