"use client"
import React, { useState } from 'react'
import Headers from './Components/Header';
import BackgroundImage from './Components/BackgroundImage';
import TaskList from './Components/TaskList';
import TaskForm from './Components/TaskForm';
const page = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [mainTask, setMainTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!validateFields(title, desc)) return;
    setMainTask([...mainTask, { title, desc }]);
    setTitle('');
    setDesc('');
  };

  const validateFields = (title, desc) => {
    if (title.trim() === '') {
      alert('Please fill at least Title');
      return false;
    }
    return true;
  };

  const deleteHandler = (index) => {
    const newTask = mainTask.filter((_, i) => i !== index);
    setMainTask(newTask);
  };
  return (
    <>
      <div className='relative z-999  overflow-hidden  bg-transparent'>
        <div className='relative z-999  w-full h-screen '>
          <Headers />
          <TaskForm
            title={title}
            desc={desc}
            setTitle={setTitle}
            setDesc={setDesc}
            onSubmit={submitHandler}
          />
          <div className='flex flex-col items-center w-full md:w-2/3   m-auto bg-[#525252]'>
            <h1 className='text-3xl absolute font-bold text-center  bg-[#525252] text-[#000000] border-b-5 border-[#000] px-4 py-2 w-full '>
              Your Tasks
            </h1>
            <div className='flex flex-col items-start mt-15 w-full h-[70vh]  bg-[#525252] rounded-lg px-4 py-3 custom-scrollbar overflow-y-scroll  scroll-smooth'>
              <ul className='  text-2xl text-zinc-300  w-full'>
                <TaskList tasks={mainTask} onDelete={deleteHandler} />
              </ul>

            </div>

          </div >

        </div>

        <BackgroundImage />

      </div>

    </>

  )

}

export default page
