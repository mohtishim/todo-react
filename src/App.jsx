import React, { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import List from "../src/Components/List/List";
import "./app.css";

import { db } from "./Config/Config";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

const App = () => {
  let [inputValue, setInputValue] = useState("");
  let [todos, setTodos] = useState([]);
  let [btnName, setTodoName] = useState("Add Todo");
  let [editId, setEditId] = useState("");

  let addTodo = async () => {
    if (!inputValue.trim()) {
      alert("Please type anything");
      return;
    }
    try {
      const docRef = await addDoc(collection(db, "todo"), {
        value: inputValue,
      });
      console.log(docRef);
      fetchData();
      setInputValue("");
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };
  let fetchData = async () => {
    let todoList = [];
    const querySnapshot = await getDocs(collection(db, "todo"));
    querySnapshot.forEach((doc) => {
      // doc.data() is never undefined for query doc snapshots
      todoList.push({
        id: doc.id,
        value: doc.data().value,
      });
    });
    setTodos(todoList);
  };
  let edit = async (id) => {
    setTodoName("Update Todo");
    setEditId(id);
    const docRef = doc(db, "todo", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setInputValue(docSnap.data().value);
      console.log("Document data:", docSnap.data().value);
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }
  };

  let update = async () => {
    if (!inputValue.trim()) {
      alert("Please add todo");
      return;
    }
    setTodoName("Add Todo");
    const washingtonRef = doc(db, "todo", editId);

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
      value: inputValue,
    });
    setInputValue("");
    fetchData();
  };

  let onDelete = async (id) => {
    await deleteDoc(doc(db, "todo", id));
    fetchData();
  };

  let deleteAll = async () => {
    todos.map((e, i) => {
      deleteDoc(doc(db, "todo", e.id));
    });
    fetchData();
  };

  console.log(todos);

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      <div style={{ marginBottom: "50px" }}>
        <h1 style={{ textAlign: "center" }}>Todo App</h1>
        <div className="mainDiv" style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <TextField 
          className="input"
            style={{ width: "40%" }}
            onChange={(e) => setInputValue(e.target.value)}
            value={inputValue}
            id="outlined-basic"
            label="Type your todo"
            variant="outlined"
          />
          <div className="headBtns" style={{display:"flex", gap:"20px"}}>
            <Button
              onClick={btnName == "Add Todo" ? addTodo : update}
              variant="contained"
            >
              {btnName}
            </Button>
            <Button onClick={deleteAll} variant="contained">
              Delete All
            </Button>
          </div>
        </div>
      </div>
      <div>
        {todos &&
          todos.map((e, i) => {
            return (
              <List
                key={e.id}
                serial={i + 1}
                text={e.value[0].toUpperCase() + e.value.slice(1).toLowerCase()}
                update={() => edit(e.id)}
                onDelete={() => onDelete(e.id)}
              />
            );
          })}
      </div>
    </>
  );
};

export default App;
