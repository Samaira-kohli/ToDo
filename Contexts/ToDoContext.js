import React from "react";
import { useContext, createContext } from "react";

const todoContext = createContext({
    todos: [
        {
            id: 1,
            title: "todo msg",
            completed: false,
        }
    ],

    addTodo: (todo)=>{},
    updateTodo: (id , todo)=>{},
    deleteTodo: (id)=>{},
    completeToggle: (id)=>{}
})

export const useTodo = () =>{
    return useContext(todoContext)
}

export const TodoProvider = todoContext.Provider