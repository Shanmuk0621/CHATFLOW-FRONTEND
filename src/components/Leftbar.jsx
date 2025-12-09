// import React, { useEffect, useState } from 'react'
// import {ProfilePicture, Userbox} from "./index.js"
// import {getAllRegisteredUsers as connectiongetAllRegisteredUsers} from "../connection/connection.js"
// import {Logoutbtn} from "./index.js"
// import { useSelector } from 'react-redux'
// import { me } from "../connection/connection";
// import {login as authLogin} from "../store/authSlice.js"
// import { useDispatch } from 'react-redux'
// import { FaUserFriends } from 'react-icons/fa'


// function Leftbar({setSelectedUser,loggedInUser}) {

//   // const dispatch = useDispatch()

//   //   useEffect(()=>{
//   //       me().then((res)=>{
//   //           if(res.success)
//   //               dispatch(authLogin(res.data))
            
//   //       })

        

//   //   },[])
    

//     // const loggedInUser = useSelector((state) => state?.auth?.userData?.user)
//     console.log("waste from left bars something +++++++++++++++++++++++",useSelector(state=>state));

//     console.log("finale ---->"  ,loggedInUser )
    

//     // const loggedInUser = {userName:"shannu",_id:"6877aa809629e0427c0efc14"}

//     const [users,setUsers] = useState([])
//   console.log("users from left bar",users)
//     useEffect(()=>
//     {
//         const RegUsersData = async()=>
//         {
//             await connectiongetAllRegisteredUsers()
//             .then((res) =>
//             {
//                 console.log("all user details",res);
//                 console.log(res.message);
                
//                 setUsers(res.data.allUsers)
//             })
//         }

//         RegUsersData()
//     },[])


//     // const users= [
//     //         {
//     //             "_id": "68787e651c8efd6d40702ca7",
//     //             "userName": "udaykiran",
//     //             "fullName": "uday",
//     //             "email": "uday@gmail.com",
//     //             "phoneNumber": "+919876987698",
//     //             "profilePhoto": "",
//     //             "createdAt": "2025-07-17T04:39:01.025Z",
//     //             "updatedAt": "2025-07-17T04:39:01.025Z",
//     //             "__v": 0
//     //         },
//     //         {
//     //             "_id": "688b8fe2033c09817ac2b399",
//     //             "userName": "swargam123",
//     //             "fullName": "yeswant",
//     //             "email": "swargam@gmail.com",
//     //             "phoneNumber": "+919876987699",
//     //             "profilePhoto": "",
//     //             "createdAt": "2025-07-31T15:46:43.004Z",
//     //             "updatedAt": "2025-07-31T15:46:43.004Z",
//     //             "__v": 0
//     //         },
//     //         {
//     //             "_id": "688cec879f76d30c9388f7ea",
//     //             "userName": "shannu",
//     //             "fullName": "alpana shanmukha srinu",
//     //             "email": "one@one.com",
//     //             "phoneNumber": "",
//     //             "profilePhoto": "",
//     //             "createdAt": "2025-08-01T16:34:15.830Z",
//     //             "updatedAt": "2025-08-01T16:34:16.319Z",
//     //             "__v": 0
//     //         }
//     //     ]
   

  


//   return (
//     <div className='bg-gray-900 w-100 h-screen'>
//       <div className='flex py-5 flex-row items-center ml-10 '>
//         <ProfilePicture userName={loggedInUser?loggedInUser?.userName:"unknown"} profilePictureURL={loggedInUser?loggedInUser?.profilePhoto:""} special={`bg-red-200  w-10 rounded-full`} className={``} />
//         <p className='text-white font-bold ml-5 mr-6'> Hello ,  {loggedInUser?.userName|| "Chaos"} </p>
//         <Logoutbtn />
//       </div>
//       <hr  className='text-white'/>

//       <div className='text-white mx-3 my-4 flex flex-row'>
//             <FaUserFriends className='mr-4 mt-1' />
//             All Users
//       </div>

//       <div>
//           {users.map( (eachUser,index) =>{ 
//             console.log("broooo",eachUser)
//           return (  <Userbox key={index} {...eachUser} onClick={() => setSelectedUser(eachUser)} />
            
//         )
//            })}
//       </div>

        
      
//       <div>

//       </div>

//     </div>
//   )
// }

// export default Leftbar

















import React, { useEffect, useState } from 'react';
import { ProfilePicture, Userbox, Logoutbtn } from "./index.js";
import { getAllRegisteredUsers as connectiongetAllRegisteredUsers } from "../connection/connection.js";
import { FaUserFriends } from 'react-icons/fa';

function Leftbar({ setSelectedUser, loggedInUser }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const RegUsersData = async () => {
      const res = await connectiongetAllRegisteredUsers();
      setUsers(res.data.allUsers);
    };
    RegUsersData();
  }, []);

  return (
    <div className="bg-gray-900 w-full h-screen overflow-y-auto">
      <div className="flex py-5 flex-row items-center ml-10">
        <ProfilePicture
          userName={loggedInUser?.userName || "unknown"}
          profilePictureURL={loggedInUser?.profilePhoto || ""}
          special="bg-red-200 w-10 rounded-full"
          className=""
        />
        <p className="text-white font-bold ml-5 mr-6">Hello, {loggedInUser?.userName || "Chaos"}</p>
        <Logoutbtn />
      </div>
      <hr className="text-white" />
      <div className="text-white mx-3 my-4 flex flex-row">
        <FaUserFriends className="mr-4 mt-1" />
        All Users
      </div>
      <div>
        {users.map((eachUser, index) => (
          <Userbox key={index} {...eachUser} onClick={() => setSelectedUser(eachUser)} />
        ))}
      </div>
    </div>
  );
}

export default Leftbar;


