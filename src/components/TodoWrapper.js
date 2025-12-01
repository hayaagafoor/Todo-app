import React, { useState } from 'react'
import TodoForm from './TodoForm'
import Todo from './Todo'
import EditTodoForm from './EditTodoForm'
import { v4 as uuidv4 } from 'uuid'
uuidv4()

const TodoWrapper = () => {
  const [todos, setTodos] = useState([])

//add todo
  const addTodo = todo => {
    setTodos([...todos, {
      id: uuidv4(),
      task: todo,
      completed: false,
      isEditing: false
    }])
  }
//delete todo
  const deleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id))
  }
//marking as completed
  const toggleComplete = id => {
    setTodos(
      todos.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed } 
          : todo
      )
    )
  }
  //editing todo
  const editTodo = id => {
    setTodos(
      todos.map(todo => 
        todo.id === id 
          ? { ...todo, isEditing: true } 
          : todo
      )
    )
  }
  // submit edited todo
  const submitEdit = (value, id) => {
    setTodos(
      todos.map(todo => 
        todo.id === id 
          ? { ...todo, task: value, isEditing: false } 
          : todo
      )
    )
  }

  return (
    <div className='TodoWrapper'>
      <h1>TODO LIST</h1>
      <TodoForm addTodo={addTodo} />

      {todos.map((todo) => 
        todo.isEditing ? (
          <EditTodoForm 
            editTodo={submitEdit} 
            task={todo}
            key={todo.id}
          />
        ) : (
          <Todo 
            key={todo.id}
            task={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        )
      )}
    </div>
  )
}

export default TodoWrapper