import { BrowserRouter, Route, Routes } from "react-router-dom";
import {useState} from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ActToDo from "./Act-To-Do";

const App = () => {
  const [userArr, setuserArr] = useState([
    { username: "Titus", password: "TITUS123" },
  ]);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="" element={<Login userArr={userArr} setuserArr={setuserArr}/>}></Route>
          <Route path="/signup" element={<Signup userArr={userArr} setuserArr={setuserArr}/>}></Route>
          <Route path="/landing" element={<ActToDo/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;