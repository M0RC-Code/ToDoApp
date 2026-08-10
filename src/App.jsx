import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTaskTxt, setNewTaskTxt] = useState("")

  const inputValue = (e) => {
    setNewTaskTxt(e.target.value)
  }

  const handleAddNewTask = () => {
    if (newTaskTxt.trim() === "") return
    const newTask = {
      id: Date.now(),
      task: newTaskTxt,
      isComplete: false
    }
    setTasks([...tasks, newTask])
    setNewTaskTxt("")
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const completeTask = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, isComplete: !task.isComplete } : task
    )
    setTasks(updatedTasks)
  }

  return (
    <div className="container">
      <div className="container-addTask">
        <input
          type="text"
          placeholder='Add new task ...'
          className='container-addTask-task-input'
          value={newTaskTxt}
          onChange={inputValue}
        />
        <button className='container-addTask-add-btn' onClick={handleAddNewTask}>
          Add
        </button>
      </div>
      <div className="container-listTask">
        <ul>
          {tasks.map((task) => (
            <div key={task.id} className="container-listTask-list">
              <li className={task.isComplete ? "complete" : "container-listTask-task"}>
                {task.task}
              </li>
              <button className="container-listTask-delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
              <button className="container-listTask-complete" onClick={() => completeTask(task.id)}>
                Complete
              </button>
            </div>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App