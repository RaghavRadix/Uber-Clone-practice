import React from 'react'
import { Link } from 'react-router-dom'

const Riding = () => {
  return (
    <div className='h-screen'>
      <Link to="/home" className='fixed right-2 top-2 h-10 w-10 bg-white flex items-center justify-center rounded-full'>
        <i className="text-lg font-medium ri-home-5-line"></i>
      </Link>
        
      <div className='h-1/2'>
      <img className='w-16 absolute left-5 top-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
      </div>
      <div className='h-1/2 p-4'>
      <div className='flex items-center justify-between'>
      <img
          className="h-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ7Kt54z31PkbdlqmqnyWnaCjvcLYRG-T_8Q&s"
          alt=""
        />
        <div className='text-right'>
          <h2 className='text-lg font-medium'>Raghav</h2>
          <h4 className='text-xl font-semibold -mt-1 -mb-1'>MP04 1234</h4>
          <p className='font-sm text-gray-600'>Maruti Suzuki</p>
        </div>
      </div>

      <div className="flex gap-2 justify-between flex-col items-center">
       
        <div className="w-full mt-5">
         
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-lg ri-map-pin-2-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A</h3>
              <p className="text-sm -mt-1 text-gray-600">
                24B, Near Kapoor's Cafe, coding school, Pune
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3">
            <i className="ri-currency-limit"></i>
            <div>
              <h3 className="text-lg font-medium">rs 193</h3>
              <p className="text-sm -mt-1 text-gray-600">Cash</p>
            </div>
          </div>
        </div>
      </div>
        <button className='w-full mt-5 bg-green-600 text-white p-2 font-semibold rounded-lg'>Make a Payment</button>
      </div>
    </div>
  )
}

export default Riding
