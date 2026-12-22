import { Link , useNavigate } from "react-router-dom";
import {useState} from "react";

const Login = (props) => {

    const userArr = props.userArr;
    const navigate = useNavigate();
    const [inUser,setinUser] = useState ("");
    const [inPass,setinPass] = useState ("");
    const [ruser,setruser] = useState (true);
    var userFound = false;
    
    const hinUser = (event) => {
        setinUser(event.target.value)
    }
    const hinPass = (event) => {
        setinPass(event.target.value)
    }

    const checkLogin = () => {
        userArr.forEach((item)=>{
            if (item.username === inUser && item.password === inPass) {
                navigate("/landing",{state:{username:inUser}})
                setruser(true)
                userFound = true;
            }
        })

        if (userFound === false) {
            setruser(false)
        }
    }
    
  return (
    <div className="bg-black p-10 flex justify-center">
      <div className="bg-white rounded-md p-14 align-middle">
        <h1 className="text-3xl font-bold">Hey Hi,</h1>
        {ruser?<p>I help you manage your activities after you login:)</p>:<p className="text-red-700">Please Sign Up before Log In</p>}
        
        <input placeholder="username" className="p-1 border border-gray-400 rounded mt-2" onChange={hinUser}/>
        <br />
        <input placeholder="password"  className="p-1 border border-gray-400 rounded mt-2" onChange={hinPass}/>
        <br />
        <button className=" px-10 py-1 bg-violet-600 rounded-lg my-4" onClick={checkLogin}>Login</button>
        <p>
          Don't have an account? <Link className="underline" to={"/signup"}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
