import type { TodosStateType } from "../../types";

const submitTodo = (
    e:React.FormEvent<HTMLFormElement>, 
    todoVal: string, 
    setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>, 
    setChangeIcon: React.Dispatch<React.SetStateAction<boolean>>, 
    setTodoVal:  React.Dispatch<React.SetStateAction<string>>
) => {
    e.preventDefault()
    setTodos(todos => [...todos, {
        id: Date.now(),
        title: todoVal,
        completed: false
    }]);
    setChangeIcon(true)
    setTodoVal("")
    setTimeout(() => {
        setChangeIcon(false)
    }, 1000);
}

export default submitTodo