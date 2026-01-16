import axios from "axios";
import { removeData, updateData } from "../api/todoapi";
import { useState } from "react";


const ENDPOINT = "http://localhost:5000/api/product";

const List = ({ item, handleGetData }) => {

    const [isEdit, setIsEdit] = useState(false);
    const [title, setTitle] = useState(item.title);

//function button 
    //delete function
    const handleDelete = async(id) => {
        removeData(id);
        console.log(id)
        await axios.delete(ENDPOINT + `/` + id)
        .then((res) => { console.log(res)
            handleGetData(); })
        .catch((err) => console.log(err) );
    }
    console.log(item);
    //edit function
    const handleEdit = (id) => {
        setIsEdit(!isEdit);
        console.log(id);
    }
    console.log(isEdit)
    //change function
    const handleChange = (e) => {
        setTitle(e.target.value);
    }
    //summit function
    const handleSummit = (id) => {
        setIsEdit(!isEdit)
        console.log(id, title);
        updateData(id, { title })
        .then((res) => {
            console.log(res);
            handleGetData();
        })
        .catch(err => console.log(err));
    }

//Button for monitoring
return (
<>
<div>{isEdit ? <input type="text" 
onChange={handleChange}
value={title}/> : <span>{item.title}</span>}</div>
{
    isEdit 
    ? <button onClick={()=>handleSummit(item.id)}>Summit</button>
    : "" 
}
<div>
<button onClick={()=>handleEdit(item.id)}>Edit</button>
<button onClick={() => handleDelete(item.id)}>Delete</button>
</div>
</>)
}
export default List