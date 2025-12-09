


// import React, { useRef,useEffect } from 'react';
// import { MessageCircle, Send } from 'lucide-react';
// import { useSelector } from 'react-redux';
// import { getAllMsgsOf2Users as connectiongetAllMsgsOf2Users, sendMessageTo } from '../connection/connection.js';
// import Input from './Input';
// // import useEffect from 'react';
// import { HiOutlineMenu } from 'react-icons/hi';
// import Userbox from './Userbox.jsx';

// function Rightbar({ selectedUser, setAllMessages, allmessages }) {
//   // console.log("sleeeeeeeeeeeeeeeeeee",selectedUser);
//   // console.log("aaaaaalllllllllllll",allmessages);

//   const messageEndRef = useRef(null);

//   useEffect(()=>
//   {
//   messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   },[allmessages])
  
//   const inputRef = useRef();
//   const loggedInUser = useSelector((state) => state?.auth?.userData?.user)

  

//   const handleSendMsg = async () => {
//     const content = inputRef.current.value.trim();
//     console.log("msg content is",content);
    
//     if (!content) return;

//     try {
//       const res = await sendMessageTo(selectedUser._id, content);
//       // console.log("1234567890",res);

      
//       setAllMessages((prev) => [...prev, {content:res.data.content,sender:{_id:res.data.sender}}]);
//       inputRef.current.value = '';
//     } catch (err) {
//       console.error('Error sending message:', err);
//     }
//   };



//   return (
//     <div className="bg-gray-800 h-screen w-full">
//       {!selectedUser ? (
//         <div className="flex-1 mt-60 flex items-center justify-center mx-auto text-gray-400">
//           <div className="text-center">
//             <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
//             <h3 className="text-xl font-semibold mb-2">Select a user to start chatting</h3>
//             <p>Choose someone from the users list to begin a conversation</p>
//           </div>
//         </div>
//       ) : (
//         <div>
//           <div className='md:block gap-10 sm:flex sm:flex-row sm:items-center sm:justify-evenly  flex  flex-row items-center justify-center'>
//             {/* <div> <HiOutlineMenu size={24}  className='text-white sm:block md:hidden '/> </div> */}
//             <Userbox  className="sm:w-100 " userName={selectedUser.userName} profilePictureURL ={selectedUser.profilePhoto } />
//           </div>

//           <div className="flex flex-col overflow-y-auto h-[calc(100vh-120px)] px-4 py-2 space-y-2 space-y-reverse">
//             {allmessages.map((msg) => {
//               // console.log("msssssssssssssssg",msg);
              
//               // console.log("message details of sender is  ",msg.sender._id);
//               // console.log("loggged in user id id ",loggedInUser._id);
              
              
//               const isSentByMe = msg?.sender?._id === loggedInUser?._id;
//               // console.log("msg send by me ot nottttttttt",isSentByMe);
              

//               return (
//                 <div
//                   key={msg._id}
//                   className={`flex ${isSentByMe ? 'justify-end' : 'justify-start'} mb-2`}
//                 >
//                   <div
//                     className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg text-white ${
//                       isSentByMe
//                         ? 'bg-blue-600 rounded-br-none'
//                         : 'bg-gray-700 rounded-bl-none'
//                     }`}
//                   >
//                     <p className="text-sm px-4">{msg.content}</p>
//                   </div>
//                 </div>
//               );
//             })}
//               <div ref={messageEndRef} />

//           </div>

//           <div className="grid grid-cols-4 mx-3  md:gap-1 md:grid-cols-12">
//             <div className="md:col-span-11 col-span-3 px-5">
//               <Input type="text" placeholder="Enter a message" ref={inputRef} />
//             </div>
//             <Send
//               className="w-8 h-8 text-white cursor-pointer mt-2 mx-3 col-span-1"
//               onClick={handleSendMsg}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Rightbar;












import React, { useRef, useEffect } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { useSelector } from 'react-redux';
import { sendMessageTo } from '../connection/connection.js';
import Input from './Input';
import Userbox from './Userbox.jsx';


function Rightbar({ selectedUser, setSelectedUser, setAllMessages, allmessages,socketDetails }) {
  const messageEndRef = useRef(null);
  const inputRef = useRef();
  const loggedInUser = useSelector((state) => state?.auth?.userData?.user);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [allmessages]);

  const handleSendMsg = async () => {
    const content = inputRef.current.value.trim();
    if (!content) return;

    try {
      console.log("///////////////////",socketDetails)

      socketDetails?.emit( "newMsg",{content,receiverId:selectedUser._id});

      const res = await sendMessageTo(selectedUser._id, content);
      setAllMessages((prev) => [...prev, {
        content: res.data.content,
        sender: { _id: res.data.sender }
      }]);
      inputRef.current.value = '';
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="bg-gray-800 h-screen w-full flex flex-col">
      {!selectedUser ? (
        <div className="flex-1 mt-60 flex items-center justify-center mx-auto text-gray-400">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Select a user to start chatting</h3>
            <p>Choose someone from the users list to begin a conversation</p>
          </div>
        </div>
      ) : (
        <>
          <div className="md:hidden p-3">
            <button onClick={() => setSelectedUser(null)} className="text-white text-xl cursor-pointer ">
              ← Back
            </button>
          </div>

          <div className="md:block gap-10 sm:flex sm:flex-row sm:items-center sm:justify-evenly flex flex-row items-center justify-center">
            <Userbox className="sm:w-100" userName={selectedUser.userName} profilePhoto={selectedUser.profilePhoto} />
          </div>

          <div className="flex flex-col overflow-y-auto h-[calc(100vh-180px)] px-4 py-2 space-y-2 space-y-reverse">
            {allmessages.map((msg, index) => {
              const isSentByMe = msg?.sender?._id === loggedInUser?._id;
              return (
                <div key={index} className={`flex ${isSentByMe ? 'justify-end' : 'justify-start'} mb-2`}>
                  <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg text-white ${
                    isSentByMe ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'
                  }`}>
                    <p className="text-sm px-4">{msg.content}</p>
                  </div>
                </div>
              );
            })}
            <div ref={messageEndRef} />
          </div>

          <div className="grid grid-cols-4 mt-10 md:gap-1 md:grid-cols-12">
            <div className="md:col-span-11 col-span-3">
              <Input  type="text" placeholder="Enter a message" ref={inputRef} />
            </div>
            <Send
              className="w-8 h-8 text-white cursor-pointer mt-2 mx-3 col-span-1"
              onClick={handleSendMsg}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default Rightbar;

