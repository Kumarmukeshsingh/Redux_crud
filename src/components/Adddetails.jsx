import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { add } from "../features/userSlice";
import { nanoid } from "@reduxjs/toolkit";

export default function Adddetails() {
  const [itemName, setItemName] = useState({
    name: "",
    age: "",
    id: "",
  });
  const dispatch = useDispatch();

  const handleChange = (e) => {
    // const {name,age}=req.body;
    //  const copydata = { ...itemName };
    //  copydata[0] =
    setItemName({ ...itemName, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(add(itemName));
    console.log(itemName);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="">
          <label htmlFor=""> name</label>
          <input
            name="name"
            // onChange={(e) => setItemName(e.target.value)}
            onChange={handleChange}
            type="text"
          />
        </div>
        <div className="">
          <label htmlFor=""> age </label>
          <input
            name="age"
            // onChange={(e) => setItemName(e.target.value)}
            onChange={handleChange}
            type="text"
          />
        </div>

        <button type="submit"> submit</button>
      </form>
    </div>
  );
}
