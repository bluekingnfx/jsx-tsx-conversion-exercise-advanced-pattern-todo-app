
import "./index.css"

const TodoInput = ({
  todoVal,
  setTodoVal
}:{
  todoVal: string,
  setTodoVal: React.Dispatch<React.SetStateAction<string>>
}) => {
  return <input className="todo_input_field"
    name="todo"
    type="text"
    value={todoVal}
    onChange={(e) => setTodoVal(e.target.value)}
    placeholder="Enter your todo..."
  />
}

export default TodoInput
