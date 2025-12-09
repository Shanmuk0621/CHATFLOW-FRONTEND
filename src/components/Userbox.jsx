import React from 'react'
import {ProfilePicture} from './index.js'


function Userbox({_id,userName,ProfilePhoto,special,onClick}) { 


  return (

    <div className='  bg-gray-300 p-4 gap-5 mb-3 rounded-lg flex flex-row items-center'>
        <ProfilePicture userName={userName} profilePictureURL={ProfilePhoto} className={` w-10 h-10 rounded-full mr-4 text-xl` } special={`${special} min-w-16 rounded-full`} />
        <div className='sm:flex items-center justify-between w-50'>
            <h2 className='text-xl  text-black font-bold text-center cursor-pointer'onClick={onClick} >  {userName} </h2>
        </div>
        
    </div>

  )
}

export default Userbox


