import "./index.css";

const TodoParentContainer = ({ children }:{
  children: React.ReactNode
}) => {
  return <main className="todo_main_content_container">{children}</main>;
};

export default TodoParentContainer;
