function AddNewTask(props){
    // deleteTask
    // completeTask
    return(
        <div>
            <li className="container-listTask-task">{props.task}</li>
            {/* <button className="container-listTask-delete" onClick={() => deleteTask(props.id)}>Delete</button>
            <button className="container-listTask-complete" onClick={() => completeTask(props.id)}>Complete</button> */}
        </div>
    )
}
export default AddNewTask;