
import "./index.css"

const AddTodoButton = ({
    changeIcon,
}:{
    changeIcon: boolean
}) => {
    return <button className="todo_input_submit_button" type="submit">{
        changeIcon ? <div style={{ color: "#08411aff", fontSize: "20px" }}></div> : "+"
    }</button>
}

export default AddTodoButton