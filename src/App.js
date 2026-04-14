import React, { useState, useEffect } from "react";
// Firebase imports
import { auth, db } from "./firebase"; 
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";

import AuthForm from "./components/AuthForm"; 
import TaskForm from "./components/TaskForm";
import TaskComponent from "./components/TaskComponent";
import Greeting from "./components/Greeting";
import UserInfo from "./components/UserInfo";
import Counter from "./components/counter";

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      const q = query(
        collection(db, "tasks"), 
        where("userId", "==", user.uid) 
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const taskData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTasks(taskData);
      });
      return () => unsubscribe();
    } else {
      setTasks([]); 
    }
  }, [user]);

  const addTask = async (newTask) => {
    try {
      await addDoc(collection(db, "tasks"), {
        userId: user.uid,
        taskName: newTask.name, 
        taskDescription: newTask.desc || "",
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (confirmDelete) {
      await deleteDoc(doc(db, "tasks", taskId));
    }
  };

  const handleLogout = () => signOut(auth);

  if (!user) {
    return <AuthForm />;
  }

  // If user is logged in, show the full dashboard
  return (
    <div style={{ padding: "20px" }}>
      <Greeting username={user.email} />
      
      <button onClick={handleLogout} style={{ marginTop: "10px" }}>Logout</button>
      <hr />

      <UserInfo />
      <Counter />
      <hr />

      <h3>My Tasks</h3>
      <TaskForm addTask={addTask} />
      <TaskComponent tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;