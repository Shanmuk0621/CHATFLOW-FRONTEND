import React from 'react';

function ProfilePicture({ userName, profilePictureURL, className = "", special = "" }) {
  const getInitialLetter = (userName) => {
    if (!userName) return "";
    return userName.charAt(0).toUpperCase();
  };

  const initialLetter = getInitialLetter(userName);

  if (profilePictureURL) {
    return <img src={profilePictureURL} alt="dp" className={`${className} rounded-full`} />;
  }

  return (
    <div className={`profile-initials bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex justify-center items-center font-semibold text-white ${special}`}>
      {initialLetter}
    </div>
  );
}

export default ProfilePicture;
