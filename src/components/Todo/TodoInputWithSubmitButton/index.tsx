import "./index.css";
import { useState } from "react";

import TodoInput from "./TodoInput";
import AddTodoButton from "./TodoAddBut";

import submitTodo from "./funcs/submitTodo";

import type { TodosStateType } from "../types";



const TodoInputWithSubmitButton = ({ setTodos }:{
  setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>
}) => {
  const [changeIcon, setChangeIcon] = useState<boolean>(false)
  const [todoVal, setTodoVal] = useState<string>("")
  return (
    <form className="todo_input_parent" onSubmit={
      (e) => {
        submitTodo(e, todoVal, setTodos, setChangeIcon, setTodoVal)
      }
    }>
      <TodoInput todoVal={todoVal} setTodoVal={setTodoVal} />
      {
        todoVal.length > 0 &&
        <AddTodoButton changeIcon={changeIcon} />
      }
    </form>
  );
};

export default TodoInputWithSubmitButton;
