const ToDoList = (props) => {
    const actArr = props.actArr;
    const setactArr = props.setactArr;

    const hDelete = (delId) => {
        var tArr = actArr.filter((item)=>{
            if (item.id === delId) {
                return false;            
            }
            else{
                return true;
            }
        })
        setactArr(tArr)
    }
    
    return (
        <div className="flex justify-between">
            <p>{props.index+1}. {props.activity}</p>
            <button onClick={()=>{hDelete(props.id)}}>❌️</button>
        </div>
    );
}

export default ToDoList;