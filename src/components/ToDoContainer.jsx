import ToDoItem from "./ToDoItem";
import {useState} from "react"

const ToDoContainer = () => {

    const [actArr,setactArr] = useState([{id:1,activity:"Go for a walk"},{id:2,activity:"Take a shower"},{id:3,activity:"Read Bible"}]);

    return (
        <>
            <ToDoItem actArr={actArr} setactArr={setactArr}/>
        </>
    )
}

export default ToDoContainer;