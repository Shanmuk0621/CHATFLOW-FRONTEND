import { useEffect,useState } from "react";
import {useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux"
import { me } from "../connection/connection";

export default function Protected ({children,authentication=true})
{

    
    const navigate = useNavigate()
    const [loader,setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status)
    // console.log("my auth status is:::::::::::::::::::::::::::",authStatus);
    

    useEffect(()=>{
        if (authentication && authStatus !== authentication)
        {
            navigate("/login")
        }
        else if (!authentication && authStatus!== authentication)
        {
            navigate("/getAllusers")
        }
        setLoader(false)
    },[authStatus,navigate,authentication])
    
    // useEffect(() => {
    //     if (authStatus !== authentication) {
    //         navigate(authentication ? "/login" : "/getAllusers");
    //     } else {
    //         setLoader(false);
    //     }
    // }, [authStatus, navigate, authentication]);


    return loader? <h1> Loading.... </h1> : <> {children} </>
}