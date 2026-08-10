import { useEffect,useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([{}]);
  const [newTask, setNewTask] = useState({});
  const [newTaskTxt, setNewTaskTxt] = useState("")

  const [styleComplete, setStyleComplete] = useState("")

  const inputValue = (e) => {
    setNewTaskTxt(e.target.value)
    setNewTask({
      id: Date.now(),
      task: newTaskTxt,
      isComplete: false
    })
  }
  const handelAddNewTask = () => {
    setTasks([...tasks, newTask])
  }
  const deleteTask = (nameTask) => {
    setTasks(tasks.filter((task, index) => {
      task.id === nameTask ? false : true
    }))
  }
  const completeTask = (nameTask) => {
    tasks.map((task, index) => {
      if(task.id === nameTask){
        if(task.isComplete === true){
          task.isComplete = false
        }else {
          task.isComplete = true
        }
      }else{
        return
      }
    })
    setStyleComplete(styleComplete === "" ? "complete" : "")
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
                <div className="container-listTask-list">
                  <li className={task.isComplete === true ? styleComplete : "container-listTask-task"}>{task.task}</li>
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