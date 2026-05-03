import { useState } from "react";

/*
Requirements:
- Input field to add a task
- Button to add task to a list
- Display list of tasks
- Bonus:
  - Delete a task
  - Mark task as completed
*/

export default function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
   type Task = {
    text: string;
    isDone: boolean
  }

  function addTask() {
    if(task.trim() === "") return;
    setTasks([...tasks, {text: task, isDone: false}]);
    setTask("");
  }

  function toggleTask(taskIndex: number) {
    setTasks(
      tasks.map((currTask, index) => 
      index === taskIndex 
      ? {...currTask, isDone: !currTask.isDone} 
      : currTask
      )
    );
  }

  return (
  <div>
    <h2>To Do List</h2>

    <input
    placeholder="Enter task..."
    value={task}
    type="text"
    onChange={(e) => setTask(e.target.value)} 
    />

    <button onClick={addTask}>Add Task</button>

    <ul>
      {tasks.map((currTask, index) => (
        <li
        onClick={() => toggleTask(index)}
        style={{
          textDecoration: currTask.isDone ? "line-through" : "none",
          cursor: "pointer"
        }}
        >{`${index + 1}. ${currTask.text}`}</li>
      ))}
    </ul>
  
  </div>
  )
}
