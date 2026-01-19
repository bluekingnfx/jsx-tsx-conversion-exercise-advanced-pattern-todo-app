
import type { TodosStateType } from '../types'
import EachTodo from './EachTodo'
import './index.css'





const TodosArea = ({
    todos,
    setTodos,
}:{
    todos: TodosStateType,
    setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>,

}) => {
    return <ul className="todo_interaction_area_container">
        {
            todos.map((todo, index) => (
                <EachTodo todo={todo} index={index} setTodos={setTodos} />
            ))
        }
    </ul>
}

export default TodosArea