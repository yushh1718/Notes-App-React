import React from 'react'
import { useState } from 'react';
import {X} from 'lucide-react'

const App = () => {

  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [task, setTask] = useState([]);
  
  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({title, detail});

    setTask(copyTask);

    setTitle('');
    setDetail('');
  }

  const deleteNote= (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e);
      }}
        className='flex lg:w-1/2  items-start p-10 gap-4 flex-col'>
          <h1 className='text-3xl font-bold'>Add Notes</h1>
          
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 w-full border-2 rounded outline-none font-medium'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value);
          }}
        />
        <textarea
          className='px-5 h-32 w-full py-2 border-2 rounded outline-none font-medium'
          placeholder='Write Details'
          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value);
          }}
        />

        <button 
        className='bg-white w-full text-black px-5 py-2 rounded outline-none font-medium hover:bg-gray-400 active:scale-95'
        >
          Add Notes
        </button>

      </form>
      <div className=' p-10 lg:border-l-2 lg:w-1/2'>
        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function(elem, idx){
            return <div key={idx} className=" 
            flex justify-between flex-col items-start
            relative h-52 w-40 bg-cover rounded-2xl text-black px-4 py-6 pb-3 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.detail}</p>
              </div>
              <button 
              onClick={()=>{
                deleteNote(idx);
              }}
              className='w-full bg-red-600 text-white py-1 text-xs  rounded font-bold hover:bg-red-900 cursor-pointer active:scale-95'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
    
  )
}

export default App
