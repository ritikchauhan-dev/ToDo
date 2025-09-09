import React from 'react'
import Image from 'next/image';
const BackgroundImage = () => {
    return (
        <div className=' w-screen h-[100vh] fixed top-0 left-0 -z-10  opacity-100 '>
            <Image
                src="/images/my-image.webp"
                alt="My Image"
                layout="fill"
                className='w-full h-full object-fill' 
            />
        </div >
    )
}

export default BackgroundImage