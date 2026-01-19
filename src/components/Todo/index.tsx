import { useState } from "react";

import TodoHeading from "./TodoHeading/index";
import TodoParentContainer from "./TodoParentContainer";
import TodoInteractionsArea from "./TodoInteractionsArea/index";
import TodoInputWithSubmitButton from "./TodoInputWithSubmitButton";


import type { TodosStateType } from "./types";

const TodoApp = () => {

  const [todos, setTodos] = useState<TodosStateType>([
    { id: 1, title: "Learn React basics", completed: false },
    { id: 2, title: "Practice useState", completed: true },
    { id: 3, title: "Understand useEffect", completed: false }
  ])

  return (
    <>
      <TodoHeading />
      <TodoParentContainer>
        <TodoInputWithSubmitButton setTodos={setTodos} />
        <TodoInteractionsArea todos={todos} setTodos={setTodos} />
      </TodoParentContainer>
    </>
  );

};

export default TodoApp;
