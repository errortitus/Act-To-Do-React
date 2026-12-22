import {useState} from "react";
import ToDoList from "./ToDoList";

const ToDoFormContainer = (props) => {

  const actArr = props.actArr;
  const setactArr = props.setactArr;
    
    const [inList,setinList] = useState("");

    const hinList = (evt) => {
      setinList(evt.target.value)
    }

    const hAdd = () => {
      setactArr([...actArr,{id:actArr.length+1,activity:inList}]);
      setinList("")
    }

    return (
        <div className="flex justify-between gap-7 py-4 flex-wrap">
          <div className="p-2">
            <h1 className="py-2 font-medium text-2xl">Manage Activities</h1>
            <input onChange={hinList} value={inList} placeholder="New Activity?" className="border border-black bg-transparent"/><button onClick={hAdd} className="text-white bg-black border border-black">Add</button>
          </div>

          <div className="p-2 bg-violet-300 rounded-md flex-grow">  
            <h1 className="py-2 font-medium text-2xl">To Do Activity</h1>
            
            {actArr.length===0?"You haven't added any activity yet.":""}
             
            {actArr.map((item,index)=> {
              return <ToDoList id={item.id} activity={item.activity} index={index} actArr={actArr} setactArr={setactArr}/>
            })}
          </div>
        </div>
    );
}

export default ToDoFormContainer;