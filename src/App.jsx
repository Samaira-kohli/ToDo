import React, { useEffect, useState } from 'react'
import TodoForm from '../Components/TodoForm'
import ToDoItems from '../Components/ToDoItems'
import { TodoProvider } from '../Contexts/ToDoContext'

function App() {
  const [todos, setTodos] = useState([])

  function addTodo(todo) {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  function updateTodo(id, msg) {
    setTodos((prev) => prev.map((item) => id === item.id ? { ...item, title: msg } : item))
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((item) => item.id !== id))
  }

  function completeToggle(id) {
    setTodos((prev) => prev.map((item) => id === item.id ? { ...item, completed: !(item.completed) } : item))
  }

  // Load todos from localStorage on first render and sets it
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    console.log(savedTodos)
    if (savedTodos && savedTodos.length > 0) {
      setTodos(savedTodos)
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    // To hide the I cursor completely--------------------- caret-transparent, property #ffecb5
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, completeToggle }}>
      <div className='bg-[#ffecb5] min-h-screen flex flex-col items-center'>
        <h1 className='caret-transparent text-[#916c3e] text-5xl font-bold p-6 mt-10'>Manage Your To-Do's</h1>
        <TodoForm />
        {todos.map((item) =>
          <div key={item.id} className='w-full max-w-4xl'><ToDoItems todo={item} /></div>
        )}
      </div>
    </TodoProvider>
  )
}

export default App