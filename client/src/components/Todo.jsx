import { useState, useEffect } from "react";
import axios from "axios";
import List from "./List";
import { getData, addData } from "../api/todoapi";

const ENDPOINT = "http://localhost:5000/api/product";

const Todo = () => {

  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  useEffect(() => {handleGetData();},[]);


  //getData
  const handleGetData = async () => {
    try {
      const res = await axios.get(ENDPOINT);
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  //onChange
  const handleOnChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAddData = async () => {
    try {
      const newData = { title: title, price: 0, status: "active" };
      const res = await addData(newData);
      console.log(res);
      handleGetData();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
    <div>
      <input type="text" name="title" onChange={handleOnChange}/>
      <button onClick={handleAddData}>Add</button>
    </div>


    <div>
      {data.map((item, index) => (
        <List key={index} item={item} handleGetData={handleGetData}/>
      ))}
      </div>
    </>
  );
};

export default Todo;
