import React from 'react'
import { Layers,Timer } from 'lucide-react'

const Cards = ({courses}) => {
  console.log({courses})
  return (
    <div className='w-91 h-101 bg-white shadow-black  rounded-2xl m-4'>
      <div className='w-full h-2/4 rounded-t-2xl overflow-hidden'>
      <img className='object-cover' src={courses.img} alt="" />

      </div>
      <div className='w-full h-2/4 rounded-t-2xl p-3 flex flex-col'>
      <div>
        <h3 className='text-2xl'>{courses.cat}</h3>
      <h2 className='text-2xl capitalize inline font-sans'> fear of Driving And Automatic Negative thoughts  </h2>


      </div>
      
      <div className='flex flex-row justify-between p-3 mt-6 '>
        <div className='flex gap-2'>
          <Layers color="#e889aa" />
        <h3>  {courses.lessons} lesson</h3>

        </div>
        <div className='flex gap-2'>
             
        <Timer color="#e889aa" />
        <h3> {courses.time}</h3>
          
        </div>
     
      </div>

      </div>
    </div>
    
  )
}

export default Cards