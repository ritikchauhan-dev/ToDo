import React from 'react'

const TaskForm = ({ title, desc, setTitle, setDesc, onSubmit }) => (
    <form onSubmit={onSubmit} className=' flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-between w-full place-self-center px-1 py-4 border-b-5 border-[#000]'>
        <input
            className='border-2 border-[#242b2b] w-80  md:w-110 lg:w-[30vw]  rounded-lg px-4 py-3'
            type="text"
            value={title}
            placeholder='Add a new Title'
            onChange={(e) => setTitle(e.target.value)}
        />
        <input
            className='border-2 border-[#242b2b] w-[100vw] md:w-110 lg:w-[60vw] rounded-lg px-4 py-3'
            type="text"
            value={desc}
            placeholder='Add a new description'
            onChange={(e) => setDesc(e.target.value)}
        />
        <button
            className='bg-[#525252] text-[#000000]  font-extrabold  text-sm rounded-lg px-5 py-2  md:px-10 md:py-2 lg:py-3 xl:py-4 hover:bg-[#525252] hover:text-[#ffffff] transition duration-300 ease-in-out'
            type="submit"
        >
            Add Task
        </button>
    </form>
);

export default TaskForm