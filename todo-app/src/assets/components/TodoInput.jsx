import React from 'react'
import { useState } from 'react'

export default function TodoInput({value, setInput}) {
  
    return (
        <div>
            <input className='text-white  border-none ring-1 ring-gray-300 px-2 py-1 rounded-md' type="text" placeholder='write somthing...' value={value} onChange={(event) => {
                setInput(event.target.value);
                console.log(event.target.value)

            }} />
        </div>
    )
}
