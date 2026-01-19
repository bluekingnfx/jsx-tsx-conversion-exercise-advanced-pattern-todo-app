
import type { TodosStateType } from "../types"



const TodoSummaryCon = ({
    todos
}:{
    todos: TodosStateType
}) => {

    const completedTodosCount = todos.filter(i => i.completed === true).length

    return <div className={todos.length == completedTodosCount ? "todo_summary_container completed" : "todo_summary_container"} >
        {
            todos.length === completedTodosCount ? "✅ All tasks completed." : <> Completed: {completedTodosCount} / {todos.length} tasks </>
        }
    </div>
}

export default TodoSummaryCon