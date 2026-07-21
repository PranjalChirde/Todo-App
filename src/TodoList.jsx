import { v4 as uuidv4 } from 'uuid';
import { useState } from "react";
import './style.css'

export default function TodoList() {
    let [todos, setTodos] = useState([{task: "sample-task", id: uuidv4(), isDone : false}]);
    let [newTodos, setNewTodos] = useState("");

    let addNewTask = () => {
        setTodos( (preValue) => {
            return [...preValue, { task: newTodos, id: uuidv4(), isDone: false}];
        });
        setNewTodos("")
    };

    let updateTodoValue = (event) => {
        setNewTodos(event.target.value);
    };

    let DeleteTask = (id) => {
        setTodos(() => todos.filter((prevTodo) => prevTodo.id != id))
    }

    let upperCaseAll = () => {
        setTodos((preValue) => (
            preValue.map((todo) => {
                return {
                    ...todo, task: todo.task.toUpperCase()
                }
            }   
        ))
    )};

    let upperCaseOne = (id) => {
        setTodos( (preValue) => (
            preValue.map( (todo) => {
                if(todo.id == id){
                    return {
                    ...todo, task: todo.task.toUpperCase()
                    }
                } else {
                    return todo;
                }
            })
        ))
    };

     let taskDone = (id) => {
        setTodos( (preValue) => (
            preValue.map( (todo) => {
                if(todo.id == id){
                    return {
                    ...todo, isDone: true
                    }
                } else {
                    return todo;
                }
            })
        ))
    };

    let allTaskDone = () => {
        setTodos((preValue) => (
            preValue.map((todo) => {
                return {
                    ...todo, isDone: true
                }
            }   
        ))
    )};
    

    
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
                            <span style={ todo.isDone ? { textDecorationLine: "line-through"} : {}}>{todo.task}</span>
                            <button onClick={() => taskDone(todo.id)}>complete!</button>
                            <button onClick={() => DeleteTask(todo.id)}>Delete</button>
                            <button onClick={() => upperCaseOne(todo.id)}>UpperCase One</button>
                        </li>
                    ))
                }
            </ul>

            <br/><br/>
            <button onClick={upperCaseAll}>UpperCase All</button>
            <button onClick={allTaskDone}>All complete!</button>
        </div>
    )
}