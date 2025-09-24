import React from 'react'

const ConfirmRide = () => {
  return (
    <div>
        <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
          props.setVehiclePanel(false)
        }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
        <h3 className='text-2xl font-semibold mb-5'>Confirm your Ride</h3>

<div className='flex gap-2 justify-between flex-col items-center'>
    <img className='h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ7Kt54z31PkbdlqmqnyWnaCjvcLYRG-T_8Q&s" alt="" />
    <div className='w-full'>
    <div className='flex items-center'>
        <i className='ri-map-pin-2-fill'></i>
        <div>
            <h3>562/11-A</h3>
            <p>24B, Near Kapoor's Cafe, coding school, Pune</p>
        </div>
    </div>
    <div></div>
    <div></div>
    </div>
    <button className='w-full bg-green-600 text-white font-semibold p-2 rounded-lg'>Confirm </button>
</div>
    </div>
  )
}

export default ConfirmRide
