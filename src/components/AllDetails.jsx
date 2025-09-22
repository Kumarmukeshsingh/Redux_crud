import React from "react";
import { useDispatch } from "react-redux";
import { removeUser } from "../features/userSlice";

function AllDetails({ user }) {
  const dispatch = useDispatch();
  const handleDelete = (userId) => {
    dispatch(removeUser(userId));
  };
  console.log(user);

  return (
    <div>
      <ul>
        {user.map((data, i) => (
          <li key={i}>
            {data.name}
            {data.age}
            {data.id}
            <button onClick={() => handleDelete(data.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AllDetails;
