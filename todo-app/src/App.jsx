import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoInput from './assets/components/TodoInput'
import AddBtn from './assets/components/AddBtn'
import TodoList from './assets/components/TodoList'

function App() {
  const [todos, setTodos] = useState([])
  const [value, setInput] = useState("")

  function addItem() {
    setTodos([...todos, value])
    setInput("");
  }

  function DeleteItem(itemToBeDeleted) {
    const updatedTodos = todos.filter((_, index) => index != itemToBeDeleted)
    setTodos(updatedTodos)

  }


  return (
    <div className='w-1/4  h-3/5 bg-gray-700 shadow-2xl p-4 flex flex-col gap-5'>
      <h1 className='text-white text-center text-lg font-bold '>Todo App</h1>
      <div className='flex gap-3 justify-center'>
        <TodoInput value={value} setInput={setInput} />
        <AddBtn addItem={addItem} />
      </div>

      <TodoList todos={todos} DeleteItem={DeleteItem} />




    </div>







  )
}

export default App
