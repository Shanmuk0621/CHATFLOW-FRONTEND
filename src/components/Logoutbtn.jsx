// import React from 'react'
// import {logout as authLogout} from "../store/authSlice.js"
// import { useDispatch } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import {SlLogout} from "react-icons/sl"
// import {logout as connectingLogout} from "../connection/connection.js"



// function Logoutbtn() {

//     const navigate = useNavigate()
//     const dispatch = useDispatch()

//     const logoutHandler = async ()=>
//     {
//         await connectingLogout()
//         .then( dispatch(authLogout) )
//         .catch(dispatch(() => {authLogout() ; navigate('/home')}))      

//     }



//   return (
//     <div>
//         <button className='inline-block px-6 py-2 duration-200 text-black' onClick={logoutHandler}>
//             <SlLogout className='text-xl text-white font-extrabold'/>
//         </button>
//     </div>
//   )
// }



// export default Logoutbtn



import React from 'react';
import { logout as authLogout } from "../store/authSlice.js";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { SlLogout } from "react-icons/sl";
import { logout as connectingLogout } from "../connection/connection.js";

function Logoutbtn() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logoutHandler = async () => {
    try {
      await connectingLogout();
    } catch (err) {
      console.error("Logout failed on backend:", err);
    } finally {
      dispatch(authLogout());
      navigate("/");
    }
  };

  return (
    <div>
      <button
        className="inline-flex items-center px-4 py-2 text-white hover:text-red-300 transition-colors duration-200"
        onClick={logoutHandler}
      >
        <SlLogout className="text-xl font-bold" />
      </button>
    </div>
  );
}

export default Logoutbtn;
