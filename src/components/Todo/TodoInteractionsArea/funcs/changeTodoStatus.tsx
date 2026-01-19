import type React from "react"
import type { TodosStateType } from "../../types"


const changeStatusTodos = (
    setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>, 
    id: number   
) => {
    setTodos(todos => {
        return todos.map(todo => {
            if (id == todo.id) {
                return { ...todo, completed: !todo.completed }
            }
            return todo
        })
    })
}


export default changeStatusTodos