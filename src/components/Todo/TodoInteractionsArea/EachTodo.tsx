
import './index.css'

import changeStatusTodos from "./funcs/changeTodoStatus"

import type { TodoType, TodosStateType } from "../types"

const EachTodo = ({
    todo,
    index,
    setTodos
}:{
    todo: TodoType,
    index: number,
    setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>,
}) => {
    return <li className={(todo.completed ? "EachTodo completed" : "EachTodo") + (index == 0 ? " FirstTodo" : "")} key={todo.id} onClick={() => changeStatusTodos(setTodos, todo.id)}>
        {todo.title}
        <div className="remove_todo_button" onClick={(e) => {
            e.stopPropagation();
            setTodos(prevTodos => prevTodos.filter(t => t.id !== todo.id));
        }}>
            🗑️
        </div>
    </li>
}

export default EachTodo