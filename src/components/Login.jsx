import React, { useState } from 'react'
import {Input,Button} from './index'
import { useNavigate } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import { login as connectionLogin } from '../connection/connection'
import {login as authLogin} from "../store/authSlice.js"
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FaUser, FaArrowLeft } from 'react-icons/fa';


function Login() {

    const {register,handleSubmit} = useForm()
    const [error,setError] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()


    const login = async (logindata)=>
    {

        await connectionLogin(logindata)
        .then((res) =>
        {
          console.log("ghjk",res)
            console.log("sss",res.data.user);
            console.log("ssss  login content ---------------------------",res.data);
         
            dispatch(authLogin(res.data))
            
            
            navigate("/getAllUsers")
        })
        .catch( (err)=>
        {
            // setError(err)
            setError(err.response?.data?.message || "Login failed");
            return;
        } )
    } 

    // const loggedInUser = useSelector((state) => state.auth.userData);
    // console.log("trying to print usernmae",loggedInUser.user);


  return (
    <div className='bg-gradient-to-r from-violet-800 via-indigo-700 to-blue-950  w-full h-screen grid place-content-center'>
        <div className='w-100 h-110 border-1 border-gray-400  bg-white/20 rounded-xl flex justify-center flex-col px-3'>
            <div className='flex flex-col items-center'>
                <div className='mt-3'>
                    <p> <FaUser color="white" size={26}/>  </p>
                </div>
                
                <div className='my-2' >
                    <h5 className='text-white font-bold text-4xl'> Welcome Back </h5>
                </div>

                <div>
                    <p className="mt-2 text-center text-base text-white">
                        Don&apos;t have any account?&nbsp;
                        <Link
                            to="/signup"
                            className="font-medium text-primary transition-all duration-200 hover:underline"
                        >
                            Sign Up
                        </Link>
                        
                    </p>
                </div>

                <div className='my-3 '>
                    <p className='text-white font-sans text-xl'> Sign in to your account  </p>
                </div>

                {error && <p className="text-rose-200 mt-2 text-center">{error}</p>}


                <form onSubmit={handleSubmit(login)}>
                    <div className='w-80'>
                    <Input 
                        type="text"
                        placeholder="Username"
                        className='my-2'
                        {...register("userName",
                            {
                                required:true,
                            }
                        )
                        }
                    />
                </div>
            
                <div className='w-80'>
                    <Input
                    type="password"
                    placeholder="Password"
                    className='mt-3'
                    {...register("password",
                        {
                            required:true,
                        }
                    )
                    }

                />
                </div>

                <div>
                    <Button 
                        type='submit'
                        bgColor='bg-gradient-to-r from-pink-600 via-blue-500 to-violet-700'
                        className='mt-5 w-80 '
                    >
                        Login

                    </Button>

                </div>

                </form>
                

                <div className='mt-2 mb-2 text-white hover:underline'>
                    <p className='flex flex-row gap-2'> <FaArrowLeft color='white' className='mt-1' />   
                        <Link to="/">
                            Back to home 
                        </Link>
                    </p>
                </div>

            </div>

        </div> 


     
    </div>
  )
}

export default Login
