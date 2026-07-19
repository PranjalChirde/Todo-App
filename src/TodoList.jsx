import { useState } from "react";
import './style.css'

export default function TodoList() {
    let [todos, setTodos] = useState(["Sample Task"]);
    let [newTodos, setNewTodos] = useState("");

    let addNewTask = () => {
        setTodos([...todos, newTodos])
        setNewTodos("")
    };

    let updateTodoValue = (event) => {
        setNewTodos(event.target.value)
    };
    
    return(
        <div>
            <h1>Todo List</h1>

            <input 
                placeholder="Enter your Todo"
                value={newTodos}
                onChange={updateTodoValue}
            />
            <button onClick={addNewTask}>Add</button>

            <br/><br/><hr/>

            <h3>Your Todo List</h3>
            <ul>
                {
                    todos.map((task) => (
                        <li>{task}</li>
                    ))
                }
            </ul>
        </div>
    )
}