import { useEffect,useState } from 'react'
import './App.css'
import AddNewTask from './Components/AddNewTask';

function App() {
  const [tasks, setTasks] = useState([{}]);
  const [newTask, setNewTask] = useState({});
  const [newTaskTxt, setNewTaskTxt] = useState("")

  const inputValue = (e) => {
    setNewTaskTxt(e.target.value)
    setNewTask({
      id: Date.now(),
      task: newTaskTxt
    })
  }
  const handelAddNewTask = () => {
    setTasks([...tasks, newTask])
  }
  const deleteTask = (nameTask) => {
    setTasks(tasks.filter((task, index) => {
      !task.id === nameTask ? true : false
    }))
  }
  const completeTask = (nameTask) => {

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
            {tasks.map((task, index) => {
              return(
                <div>
                  <li className="container-listTask-task">{task.task}</li>
                  <button className="container-listTask-delete" onClick={() => deleteTask(task.id)}>Delete</button>
                  <button className="container-listTask-complete" onClick={() => completeTask(task.id)}>Complete</button> 
                </div>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
