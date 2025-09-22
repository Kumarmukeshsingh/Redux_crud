import { useState } from "react";

import "./App.css";
import Adddetails from "./components/Adddetails";
import AllDetails from "./components/AllDetails";
import { useSelector } from "react-redux";

// "https://684a76be165d05c5d358ce01.mockapi.io/crud

function App() {
  const user = useSelector((state) => state.userDetail);
  // console.log(userDelatils);

  return (
    <>
      <div>
        <h1> helllo borother </h1> <Adddetails />
        <div>
          <AllDetails user={user} />
        </div>
      </div>
    </>
  );
}

export default App;
