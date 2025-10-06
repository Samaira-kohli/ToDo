import React, { useState } from 'react'
import { useTodo } from '../Contexts/ToDoContext'

function ToDoItems({ todo }) {
    const { updateTodo, deleteTodo, completeToggle } = useTodo()
    const [msg, setMsg] = useState(todo.title)
    const [isEditable, setisEditable] = useState(false)

    function update() {
        if (isEditable) {
            updateTodo(todo.id, msg)
        }
        setisEditable((prev) => !prev)
    }

    return (
        <div className={`flex rounded-lg px-3 py-1.5 gap-x-3 duration-300 mt-4 text-black ${(todo.completed) ? 'bg-[#e6d09bb0]' : 'bg-[#fcf9e4]'}`}>
            <input type='checkbox'
                className='cursor-pointer'
                checked={todo.completed}
                onChange={() => completeToggle(todo.id, todo)} />

            <input type='input'
                className={`text-[#634725] text-2sm flex-grow pl-3 outline-none ${(todo.completed) ? 'line-through' : ''} ${isEditable ? '' : 'caret-transparent'}`}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                // When readOnly={true}, the input shows the value but the user cannot change it
                readOnly={!isEditable} />


            <div className=' text-sm flex gap-2 w-fit '>
                <button className='bg-[#ffffff] rounded-lg shadow-[#7f5c4524] shadow-md w-8 h-7 cursor-pointer caret-transparent'
                    onClick={update}
                    disabled={todo.completed}>{isEditable ? "✔️" : '🖍️'}</button>

                <button className='bg-[#ffffff] rounded-lg shadow-[#7f5c4527] shadow-md w-8 h-7 cursor-pointer caret-transparent'
                    onClick={() => deleteTodo(todo.id)}>❌</button>
            </div>

        </div>
    )
}

export default ToDoItems
