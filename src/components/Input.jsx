import React, { useId ,forwardRef} from 'react'



function Input( {
                    label,
                    type="text",
                    className="",
                    defaultValue = "",
                    ...props
                },
                ref
) {

    const id = useId()


  return (
    <div>
        <input 
            type={type}
            ref={ref}
            id={id}
            defaultValue={defaultValue}
            className={`w-full h-full bg-gray-200 placeholder:text-gray-400 font-sans px-4 py-3 rounded-xl  border border-red-400  ${className}`}
            {...props}
        />
        {label && (
            <label
                htmlFor={id}
                className=""
            >
                {label}

            </label>
        )}

    </div>
  )
}

export default forwardRef(Input)

