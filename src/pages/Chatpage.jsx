// // import React, { useEffect, useState } from 'react'
// // import Leftbar from '../components/Leftbar'
// // import Rightbar from '../components/Rightbar'
// // import { getAllMsgsOf2Users as connectiongetAllMsgsOf2Users } from '../connection/connection'

// // function Chatpage() {

// //     const [seluser,setSeluser] = useState("")
// //     const [messages,setMessages] = useState([])


// //     useEffect(()=>
// //     {
// //         const res = connectiongetAllMsgsOf2Users(seluser._id)
// //         .then((res) => setMessages(res.message))
// //     },[])
   
// //   return (    
// //     <div className='flex flex-row'>

// //         <Leftbar setSelectedUser={setSeluser} />
// //         <Rightbar seluser={seluser} setAllMessages={setMessages} allmessages={messages} />
        
// //     </div>
// //   )
// // }

// // export default Chatpage


// import React, { useEffect, useState } from 'react';
// import Leftbar from '../components/Leftbar';
// import Rightbar from '../components/Rightbar';
// import { getAllMsgsOf2Users as connectiongetAllMsgsOf2Users } from '../connection/connection';
// import {login as authLogin} from "../store/authSlice.js"
// import { me } from "../connection/connection";
// import { useDispatch } from 'react-redux'
// import { useSelector } from 'react-redux';


// function Chatpage() {

//    const dispatch = useDispatch()
  
//       useEffect(()=>{
//           me().then((res)=>{
//               if(res.success)
//                   dispatch(authLogin(res.data))
              
//           })
  
          
  
//       },[])

//     const loggedInUser = useSelector((state) => state?.auth?.userData?.user)
    

  

//   const [seluser, setSeluser] = useState(null);
//   const [messages, setMessages] = useState([]);

//   useEffect(() => {
//     const fetchMessages = async () => {
//       console.log("seluser in fecth message",seluser);
      
//       if (!seluser?._id) return;

//       try {
//           console.log("hai chatoage");
//         const res = await connectiongetAllMsgsOf2Users(seluser._id);

//         console.log("alll from chatpage msgss",res);
        
        
//         setMessages(res.data || []);
//       } catch (error) {
//         console.error('Failed to fetch messages:', error);
//       }
//     };

//     fetchMessages();
//   }, [seluser,setMessages]);

//   return (
//     <div className="flex flex-row">
//       {/* <div></div> */}
//       <Leftbar setSelectedUser={setSeluser} loggedInUser={loggedInUser} />     
//       <Rightbar
//         selectedUser={seluser}
//         setAllMessages={setMessages}
//         allmessages={messages}
//       />
//     </div>
//   );
// }

// export default Chatpage;



import React, { useEffect, useState } from 'react';
import Leftbar from '../components/Leftbar';
import Rightbar from '../components/Rightbar';
import { getAllMsgsOf2Users as connectiongetAllMsgsOf2Users } from '../connection/connection';
import { login as authLogin } from "../store/authSlice.js";
import { me } from "../connection/connection";
import { useDispatch, useSelector } from 'react-redux';
import {io} from "socket.io-client"
import { set } from 'react-hook-form';

function Chatpage() {
  // const [socket,setSocket] = useState()

  const dispatch = useDispatch();
  const loggedInUser = useSelector((state) => state?.auth?.userData?.user);
  // console.log(loggedInUser);
  
  const [socket,setSocket] = useState();
   const [seluser, setSeluser] = useState(null);
  const [messages, setMessages] = useState([]);


  useEffect(()=>
  {
    console.log("btuhb-------------->",loggedInUser)
    const soc = io("http://localhost:3000",{query:{userId:loggedInUser?._id}})

      setSocket(soc)

      soc.on("newMsg",(msg)=>
      {
        setMessages((prev)=>
        {
          return [...prev,{content:msg , sender:{_id:undefined}}]
        })
        
      })

  },[loggedInUser])

  useEffect(() => {
    me().then((res) => {
      if (res.success) {
        dispatch(authLogin(res.data));
      }
    });
  }, []);

 

  useEffect(() => {
    const fetchMessages = async () => {
      if (!seluser?._id) return;
      try {
        const res = await connectiongetAllMsgsOf2Users(seluser._id);
        setMessages(res.data || []);
      } catch (error) {
        console.error('Failed to fetch messages:', error);
      }
    };
    fetchMessages();
  }, [seluser]);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <div className={`w-full md:w-[30%] ${seluser ? 'hidden' : 'block'} md:block`}>
        <Leftbar setSelectedUser={setSeluser} loggedInUser={loggedInUser} />
      </div>
      <div className={`w-full md:w-[70%] ${seluser ? 'block' : 'hidden'} md:block`}>
        <Rightbar
          selectedUser={seluser}
          setSelectedUser={setSeluser}
          setAllMessages={setMessages}
          allmessages={messages}
          socketDetails={socket}
        />
      </div>
    </div>
  );
}

export default Chatpage;
