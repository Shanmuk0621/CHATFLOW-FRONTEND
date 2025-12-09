import React from 'react'

function Button(
    {
        children,
        type="button",
        className="",
        bgColor=""

    }
) {
  return (
    <button className={`px-4 py-2 w-65 rounded-xl font-medium hover:text-gray-300 text-white  hover:bg-gradient-to-br focus:ring-2 focus:ring-white shadow-2xl shadow-blue-500 me-2 mb-2     ${bgColor} ${className}`}>
        {children}
    </button>
  )
}

export default Button

