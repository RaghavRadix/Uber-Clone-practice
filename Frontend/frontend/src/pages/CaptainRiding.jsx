import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FinishRide from '../components/FinishRide'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const CaptainRiding = () => {

  const [finishRidePanel, setFinishRidePanel] = useState(false)
  const finishRidePanelRef = useRef(null)

  useGSAP(function() {
    if(finishRidePanel) {
      gsap.to(finishRidePanelRef.current, {
        transform: 'translateY(0)',
      })
    } else {
      gsap.to(finishRidePanelRef.current, {
        transform: 'translateY(100%)',
      })
    }
  }, [finishRidePanel])

  return (
    <div className='h-screen relative'>
      
    <div className='fixed p-4 top-0 flex items-center justify-between w-screen'>
      <img className='w-16 ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ7Kt54z31PkbdlqmqnyWnaCjvcLYRG-T_8Q&s" alt="" />
      <Link to="/captain-home" className='h-10 w-10 bg-white flex items-center justify-center rounded-full'>
      <i className="text-lg font-medium i-logout-box-r-line"></i>
    </Link>
    </div>
      
    <div className='h-4/5'>
    <img className='w-16 absolute left-5 top-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
    </div>
    <div className='h-1/5 p-6 bg-yellow-400 flex items-center relative justify-between pt-10'
    onClick={() => {
      setFinishRidePanel(true)
    }}
    >
    <h5 className='p-1 text-center w-[95%] absolute top-0' onClick={() => {
         
        }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
      <h4 className='text-xl font-semibold'>4 km away</h4>
      <button className='w-full mt-1 bg-red-600 text-white font-semibold p-3 rounded-lg'>Complete Ride</button>


    </div>

    <div ref = {finishRidePanelRef} className='fixed w-full z-10 bottom-0 h-screen translate-y-full px-3 bg-white py-10 pt-12'>
        <FinishRide setFinishRidePanel={setFinishRidePanel}/>
      </div>
  </div>
)
}

export default CaptainRiding
