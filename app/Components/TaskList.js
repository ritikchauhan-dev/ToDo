import React from 'react'

const TaskList = ({ tasks, onDelete }) => {
    if (tasks.length === 0) {
        return <li>'No Task Found'</li>;
    }

    return tasks.map((item, index) => (
        <li key={index} className='border-2 flex flex-col justify-between items-center w-full border-[#00e6e6] rounded-lg px-4 py-3 my-2'>
            <div className='flex flex-col  w-full'>
                <h1 className='font-bold text-black break-words whitespace-normal'>{item.title}</h1>
                <p className='text-xl text-fuchsia-200 break-words whitespace-normal '>{item.desc}</p>
            </div>
            <button onClick={() => onDelete(index)} className='bg-red-400 md:px-6 py-1 px-1 md:py-2 md:h-15 w-30 rounded-xl'>
                Delete
            </button>
        </li>
    ));
};

export default TaskList