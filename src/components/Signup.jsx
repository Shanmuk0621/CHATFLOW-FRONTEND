// import React from 'react'
// import {Button,Input} from "../components/index.js"
// import {Link,Navigate, useNavigate} from "react-router-dom"
// import {useForm} from "react-hook-form"
// import {login as authLogin} from "../store/authSlice.js"
// import {useDispatch} from "react-redux"
// import {register as connectionRegister} from "../connection/connection.js"
// import {login as connectionLogin} from "../connection/connection.js"
// import {getAllRegisteredUsers as connectiongetAllRegisteredUsers} from "../connection/connection.js"
// import { useState } from 'react'
// import { FaUser ,FaArrowLeft} from 'react-icons/fa'
// import {RxAvatar} from "react-icons/rx"




// function Signup() {
//     const navigate = useNavigate()
//     const dispatch = useDispatch()
//     const [profilePhoto,setProfilePhoto] = useState()
//     const [error,setError] = useState("")
//     const [loading,setLoading] = useState(false)
//     const [step,setStep] = useState(false)
//     const {register,handleSubmit} = useForm()

//     const next = (data)=>
//     {
//         if ([data.userName,data.fullName,data.phoneNumber,].some((field) => field.trim() === ""  )) setError("All fields are required") 
//         else setStep(true)
//     }

//     const submitSignUP = async (data)=>
//     {

//         const formData = new FormData() 
//         formData.append("userName",data.userName)
//         formData.append("fullName",data.fullName)
//         formData.append("email",data.email)
//         formData.append("password",data.password)
//         formData.append("profilePhoto",data.profilePhoto)
//         formData.append("phoneNumber",data.phoneNumber)
        
//         await connectionRegister(formData)
//         .then( ()=>
//         {
//           setLoading(true)
//           const login = async (data)=>
//           {
            
//             await connectionLogin(data)
//             .then((res)=>
//             {
//               dispatch(authLogin(res.message.user))
//               navigate("/getAllUsers")
//             })
//             .catch((err)=>
//             {
//               setError(err)
//             })

//             // await connectiongetAllRegisteredUsers()
//             // .then((res)=>
//             // {

//             // })

//           }
//           login({email:data.email,password:data.password,phoneNumber:data.phoneNumber,userName:data.userName})
//         } )
//         .catch((err)=>
//         {
//           setError(err)
//         })


//     }


//     const handleProfilePhotoChange = (event) => {
//         const file = event.target.files[0];
//         if(file.size > 3 * 1024 * 1024){
//             setError("profilePhoto should be less than 3MB");
//             return ;
//         }
//         if (file) {
//           const reader = new FileReader();
//           reader.onloadend = () => {
//             setProfilePhoto(reader.result);
//           }
//           reader.readAsDataURL(file);
//         }}

//     if (loading) return <h1> loading ....</h1>

//     if (!loading)  return (
    
//     <div className='bg-gradient-to-r from-violet-800 via-indigo-700 to-blue-950  w-full h-screen grid place-content-center'>
      
//       <div className='w-100 h-150 border-1  border-gray-400  bg-white/20 rounded-xl flex justify-center flex-col px-3'>
//         <div className='flex flex-col items-center'>
             
//              <div className='mt-3'>
//                   <p> <FaUser color="white" size={32}/>  </p>
//              </div>

//             <div className='mt-4'>
//                   <h1 className='text-white font-bold text-4xl'> Join ChatFlow </h1>
//             </div>

//             <div>
//                 <p className="mt-4 text-center text-base text-white">
//                     Already have an account?&nbsp;
//                        <Link
//                            to="/login"
//                            className="font-medium text-primary transition-all duration-200 hover:underline"
//                        >
//                            Login
//                        </Link>
                                    
//                  </p>
//             </div>

//             <div className='my-5 '>
//                     <p className='text-white font-sans text-xl'> Create your Account </p>
//             </div>

//             {error && <p className="text-rose-200 mt-2 text-center">{error} </p>}

//             {!step?
//               <div>
//               <form onSubmit={handleSubmit(next)}>
//                   <div className='w-80'>
//                         <Input 
//                             type="text"
//                             placeholder="Username"
//                             className='my-3'
//                             {...register("userName",
//                                 {
//                                     required:true,
//                                 }
//                             )
//                             }
//                         />
//                   </div>

//                    <div className='w-80'>
//                         <Input 
//                             type="text"
//                             placeholder="FullName"
//                             className='my-3'
//                             {...register("fullName",
//                                 {
//                                     required:true,
//                                 }
//                             )
//                             }
//                         />
//                   </div>

//                    <div className='w-80'>
//                         <Input 
//                             type="number"
//                             placeholder="PhoneNumber"
//                             className='my-3'
//                             // maxlength="10"
//                             {...register("phoneNumber",
//                                 {
//                                     required:true,
//                                 }
//                             )
//                             }
//                         />
//                   </div>
                  
//                   <div>
//                     <Button 
//                         type='submit'
//                         bgColor='bg-gradient-to-r from-green-300 via-green-500 to-green-400'
//                         className='mt-5 w-80 '
//                     >
//                         Next
//                     </Button>

//                   </div>
                  
    

//               </form> 

//               <div className='mt-2 ml-26 mb-5 text-white hover:underline'>
//                       <p className='flex flex-row gap-2'> <FaArrowLeft color='white' className='mt-1' />   
//                                           <Link to="/home">
//                                               Back to home 
//                                           </Link>
//                         </p>
//               </div>
    
//               </div>

//               :
//               <form onSubmit={handleSubmit(submitSignUP)}>

//                 <div className='flex flex-col items-center'>
//                   <div>
//                       <label className="cursor-pointer mt-3" onChange={handleProfilePhotoChange}>

//                       <input type="file" className="hidden" accept="image/*" {...register("profilePhoto")}/>
//                             {!profilePhoto ? <div className="text-white font-sans font-bold text-center"><RxAvatar className="text-pink-200 ml-2 font-bold text-7xl"/>  Profile Photo  </div>:
//                                     <img src={profilePhoto} className='rounded-full w-44 h-44'/>}
//                       </label>
//                   </div>
                                
//                   <div className='w-80'>
//                                       <Input
//                                       type="email"
//                                       placeholder="Email: "
//                                       className='mt-2'
//                                       {...register("email",
//                                           {
//                                               required:true,
//                                           }
//                                       )
//                                       }
                  
//                                   />
//                   </div>

//                   <div className='w-80'>
//                                       <Input
//                                       type="password"
//                                       placeholder="Password: "
//                                       className='mt-2'
//                                       {...register("password",
//                                           {
//                                               required:true,
//                                           }
//                                       )
//                                       }
                  
//                                   />
//                     </div>
                    
//                     <Button 
//                         type='submit'
//                         bgColor='bg-gradient-to-r from-green-300 via-green-500 to-green-400'
//                         className='mt-3 w-80 '
//                     >
//                         Sign In
//                     </Button>

//                     <div className='mt-1 mb-2 text-white hover:underline'>
//                       <p className='flex flex-row gap-2'> <FaArrowLeft color='white' className='mt-1' />   
//                                           <Link to="/home">
//                                               Back to home 
//                                           </Link>
//                         </p>
//                     </div>
                    

//                 </div>
               
                        
                          
//               </form>
          
//           }


//         </div>

        
//       </div>      


//     </div>
//   )
// }

// export default Signup



import React, { useState } from 'react';
import { Button, Input } from "../components/index.js";
import { Link, useNavigate } from "react-router-dom";
import { set, useForm } from "react-hook-form";
import { login as authLogin } from "../store/authSlice.js";
import { useDispatch } from "react-redux";
import {
  register as connectionRegister,
  login as connectionLogin,
} from "../connection/connection.js";
import { FaUser, FaArrowLeft } from 'react-icons/fa';
import { RxAvatar } from "react-icons/rx";

function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [profilePhoto, setProfilePhoto] = useState();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const next = (data) => {
    if ([data.userName, data.fullName].some(field => field.trim() === "")) {
      setError("All fields are required");
    } else {
      setError("");
      setStep(true);
    }
  };

  const handleProfilePhotoChange = (event) => {
    const file = event.target.files[0];
    if (file?.size > 3 * 1024 * 1024) {
      setError("Profile photo should be less than 3MB");
      return;
    }
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignupSubmit = async (data) => {
    const formData = new FormData();
    formData.append("userName", data.userName);
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("profilePhoto", data.profilePhoto[0]);
    formData.append("phoneNumber", data.phoneNumber);

    try {
      await connectionRegister(formData);
      setLoading(true);

      await connectionLogin({
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
        userName: data.userName,
      }).then((res) => {
        dispatch(authLogin(res.message.user));
        navigate("/getAllUsers");
      }).catch((err) => {
        setError(err);
      });
    } catch (err) {
      setError(err);
    }

    setLoading(false);
  };

  if (loading) return <h1>Loading... </h1>;

  return (
    <div className='bg-gradient-to-r from-violet-800 via-indigo-700 to-blue-950 w-full h-screen grid place-content-center'>
      <div className='w-100 h-160 border border-gray-400 bg-white/20 rounded-xl flex justify-center flex-col px-3'>
        <div className='flex flex-col items-center'>
          <div className='mt-3'>
            <FaUser color="white" size={32} />
          </div>

          <h1 className='mt-4 text-white font-bold text-4xl'>Join ChatFlow</h1>

          <p className="mt-4 text-center text-base text-white">
            Already have an account?&nbsp;
            <Link to="/login" className="font-medium text-primary hover:underline">Login</Link>
          </p>

          <p className='my-5 text-white font-sans text-xl'>Create your Account</p>

          {error && <p className="text-rose-200 mt-2 text-center">{error}</p>}

          {!step ? (
            <form onSubmit={handleSubmit(next)}>
              <div className='w-80'>
                <Input
                  type="text"
                  placeholder="Username"
                  className='my-3'
                  {...register("userName", { required: true })}
                />
                {errors.userName && <p className="text-red-200">Username is required</p>}
              </div>

              <div className='w-80'>
                <Input
                  type="text"
                  placeholder="Full Name"
                  className='my-3'
                  {...register("fullName", { required: true })}
                />
                {errors.fullName && <p className="text-red-200">Full Name is required</p>}
              </div>

              <div className='w-80'>
                <Input
                  type="text"
                  placeholder="Phone Number"
                  className='my-3'
                  {...register("phoneNumber", { required:true, maxLength:13, minLength:13})}
                />
                {errors.phoneNumber && <p className="text-red-200">Phone number is required (max 13 digits including country code )</p>}
              </div>

              <Button
                type='submit'
                bgColor='bg-gradient-to-r from-green-300 via-green-500 to-green-400'
                className='mt-5 w-80'
              >
                Next
              </Button>

              <div className='mt-2 mb-5 text-white hover:underline'>
                <p className='flex gap-2'>
                  <FaArrowLeft className='mt-1' />
                  <Link to="/home">Back to home</Link>
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit(handleSignupSubmit)}>
              <div className='flex flex-col items-center'>
                <label className="cursor-pointer mt-3">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register("profilePhoto", {
                    //   required: true,
                      onChange: handleProfilePhotoChange
                    })}
                  />
                  {!profilePhoto ? (
                    <div className="text-white font-sans font-bold text-center">
                      <RxAvatar className="text-pink-200 ml-2 text-7xl" />
                      Profile Photo
                    </div>
                  ) : (
                    <img src={profilePhoto} alt="Preview" className='rounded-full w-44 h-44' />
                  )}
                </label>
                {errors.profilePhoto && <p className="text-red-300">Profile photo is required</p>}

                <div className='w-80'>
                  <Input
                    type="email"
                    placeholder="Email"
                    className='mt-2'
                    {...register("email", { required: true })}
                  />
                  {errors.email && <p className="text-red-300">Email is required</p>}
                </div>

                <div className='w-80'>
                  <Input
                    type="password"
                    placeholder="Password"
                    className='mt-2'
                    {...register("password", { required: true })}
                  />
                  {errors.password && <p className="text-red-300">Password is required</p>}
                </div>

                <Button
                  type='submit'
                  bgColor='bg-gradient-to-r from-green-300 via-green-500 to-green-400'
                  className='mt-3 w-80'
                >
                  Sign Up
                </Button>

                <div className='mt-1 mb-2 text-white hover:underline'>
                  <p className='flex gap-2'>
                    <FaArrowLeft className='mt-1' />
                    <Link to="/">Back to home</Link>
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Signup;


