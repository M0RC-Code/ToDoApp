import { useEffect,useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState([]);
  const [newTaskText, setNewTaskText] = useState("");
  const [newTask, setNewTask] = useState({});

  const inputValue = (e) => {
    setNewTaskText(e.target.value);
  }
  const handelAddNewTask = () => {
    setNewTask({
      id: 1,
      task: newTaskText,
      isComplete: false
    })
    setTask(newTask)
    console.log(task)
  }
  return (
    <>
      <div className="container">
        <div className="container-addTask">
          <input type="text" placeholder='Add new task ...' className='container-addTask-task-input' onChange={inputValue}/>
          <button className='container-addTask-add-btn' onClick={handelAddNewTask}>Add</button>
        </div>
        <div className="container-listTask">
          <ul>
            <li>go to gym</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
