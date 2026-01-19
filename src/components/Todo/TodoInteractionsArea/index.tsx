
import "./index.css"

import TodosArea from "./TodosArea"
import TodoSummaryCon from "./TodoSummaryCon"


import type { TodosStateType } from "../types"


const TodoInteractionsArea = ({ todos, setTodos }:{
    todos: TodosStateType,
    setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>,

}) => {

    if (todos.length == 0) {
        return null
    }

    return <>
        <div className="todo_interaction_area_parent_container">
            <TodosArea todos={todos} setTodos={setTodos} />
            <TodoSummaryCon todos={todos} />
        </div>
    </>
}

export default TodoInteractionsArea