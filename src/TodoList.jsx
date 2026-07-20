import { v4 as uuidv4 } from 'uuid';
import { useState } from "react";
import './style.css'

export default function TodoList() {
    let [todos, setTodos] = useState([{task: "sample-task", id: uuidv4()}]);
    let [newTodos, setNewTodos] = useState("");

    let addNewTask = () => {
        setTodos( (preValue) => {
            return [...preValue, { task: newTodos, id: uuidv4() }];
        });
        setNewTodos("")
    };

    let updateTodoValue = (event) => {
        setNewTodos(event.target.value);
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
                    todos.map((todo) => (
                        <li key={todo.id}>
                            <span>{todo.task}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}