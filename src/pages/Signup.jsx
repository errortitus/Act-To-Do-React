import { Link , useNavigate } from "react-router-dom";
import {useState} from "react";

const Signup = (props) => {

    const userArr = props.userArr;
    const setuserArr = props.setuserArr;
    const navigate = useNavigate();
    const [eUser,seteUser] = useState ("");
    const [ePass,setePass] = useState ("");
    const [eConPass,seteConPass] = useState ("");
    const [checkPass,setcheckPass] = useState (true);
    
    const heUser = (event) => {
        seteUser(event.target.value)
    }

    const hePass = (event) => {
        setePass(event.target.value)
    }

    const heConPass = (event) => {
        seteConPass(event.target.value)
    }

    const adduserArr = () => {
        if (ePass === eConPass) {
            setcheckPass(true)
            setuserArr([...userArr,{username:eUser,password:eConPass}])
            navigate("/")
        }
        else{
            setcheckPass(false)
        }
    }

  return (
    <div className="bg-black p-10 flex justify-center">
      <div className="bg-white rounded-md p-14 align-middle">
        <h1 className="text-3xl font-bold">Hey Hi,</h1>
        <p>I help you manage your activities after you Sign Up:)</p>
        <input placeholder="username" className="p-1 border border-gray-400 rounded mt-2" onChange={heUser}/>
        <br />
        <input placeholder="password"  className="p-1 border border-gray-400 rounded mt-2" onChange={hePass}/>
        <br />
        <input placeholder="confirm password"  className="p-1 border border-gray-400 rounded mt-2" onChange={heConPass}/>
        <br />
        <button className=" px-10 py-1 bg-yellow-400 rounded-lg my-4" onClick={adduserArr}>Sign Up</button>
        {checkPass?<p></p>:<p className="text-red-600">Wrong Confirm Password</p>}
        <p>
          Already have an account? <Link className="underline" to={"/"}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
