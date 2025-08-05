import React from 'react'

function NotFound() {
  return (
    <div className='h-screen justify-center items-center flex'>
      <div className='border-t-4 rounded-md border-black'>
        <div className='h-30 w-100 flex flex-col bg-white shadow-lg gap-5 justify-center items-center hover:scale-95 duration-75'>
          <h1 className='font-bold text-2xl pl-4 '>Error <span className='text-red-500'>404</span></h1>
          <h1 className='text-2xl font-bold'>Page Not Found</h1>
        </div>
      </div>
    </div>
  )
}

export default NotFound
