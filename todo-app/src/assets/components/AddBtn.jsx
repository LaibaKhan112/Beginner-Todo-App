import React from 'react'
import { useState } from 'react'


export default function AddBtn({addItem}) {
    
  return (
    <div>
         <button className='text-black bg-gray-300 border-none ring-1 ring-gray-300 px-2 py-1 rounded-md' onClick={addItem} >Add</button>
    </div>
  )
}
