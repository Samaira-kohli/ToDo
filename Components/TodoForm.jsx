import React, { useState } from 'react'
import { useTodo } from '../Contexts/ToDoContext'

function TodoForm() {
    const [todo, setTodo] = useState('')
    const { addTodo } = useTodo()

    function submit(e) {
        e.preventDefault()
        if (!todo) return
        addTodo({ title: todo, completed: false })
        setTodo('')
    }

    return (
        <form onSubmit={submit} className="w-full px-4">
            <div className='max-w-4xl mx-auto flex h-11 rounded-xl shadow-[#7f5c4527] shadow-md'>
                <input type='input'
                    placeholder='Write To-do...'
                    className='bg-[#fcf9e4] text-[#634725] p-1 text-2sm flex-grow rounded-l-lg pl-3 outline-none'
                    value={todo}
                    onChange={(e) => setTodo(e.target.value)} />

                <button className='bg-[#916c3e]  text-amber-50 p-1 text-sm rounded-r-lg w-15 cursor-pointer'>Add</button>
            </div>
        </form>
    )
}

export default TodoForm



