import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons'
import { faTrash ,faCheck } from '@fortawesome/free-solid-svg-icons'

const Todo = ({ task, toggleComplete, deleteTodo, editTodo }) => {
  return (
    <div className='Todo'>
      <p className={`${task.completed ? "completed" : ""}`}>
        {task.task}
      </p>

    <div className="todo-icons">
        <FontAwesomeIcon 
          icon={faCheck} 
          onClick={() => toggleComplete(task.id)} 
          className="check-icon"
        />

        <FontAwesomeIcon 
          icon={faPenToSquare} 
          onClick={() => editTodo(task.id)}
        />
        <FontAwesomeIcon 
          icon={faTrash} 
          onClick={() => deleteTodo(task.id)}
        />
      </div>
    </div>
  )
}

export default Todo