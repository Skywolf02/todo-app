import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasksData"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasksData", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (text.trim() === "" || taskDate === "" || taskTime === "") return;

    const newTask = {
      id: Date.now(),
      name: text,
      date: taskDate,
      time: taskTime,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
    setTaskDate("");
    setTaskTime("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="container">
      <h2>Task Manager</h2>

      <div className="inputSection">
        <input  id="chidiya"  type="text"  placeholder="Enter task"  value={text}  onChange={(e) => setText(e.target.value)}/>

        <input type="date" value={taskDate} onChange={(e) => setTaskDate(e.target.value)} />

        <input type="time" value={taskTime} onChange={(e) => setTaskTime(e.target.value)} />

        <button id="chidiyaayi" onClick={addTask} > Add </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "done" : ""}>
            <div onClick={() => toggleTask(task.id)}>
              <strong>{task.name}</strong>
              <br />
              <small>{task.date} | {task.time}</small>
            </div>

            <button className="chidiyaudi" onClick={() => deleteTask(task.id)}>  Delete  </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;