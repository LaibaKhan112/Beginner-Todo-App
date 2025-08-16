import React from 'react'

export default function TodoList({todos, DeleteItem}) {
  return (
    <div>
         <div className='flex flex-col justify-center items-center gap-3'>

                {
                    todos.map((item, index) => {
                        return <div key={index} className=' relative w-3/4 h-9 bg-gray-300 text-black font-bold rounded-md text-center flex justify-center items-center'>

                            <li className='list-none'>{item}</li>
                            <button className='absolute -top-1 right-2 font-medium text-sm hover:text-red-400' onClick={() => { DeleteItem(index) }}>x</button>




                        </div>
                    })
                }
            </div>

    </div>
  )
}
