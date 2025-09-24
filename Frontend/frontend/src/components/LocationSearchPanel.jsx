import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LocationSearchPanel = (props) => {
  //sample array for location
  const locations = [
    "24B, Near Kapoor's Cafe, coding school, Pune",
    "22B, Near Kapoor's Cafe, coding school, Pune",
    "20B, Near Kapoor's Cafe, coding school, Pune",
    "18B, Near Kapoor's Cafe, coding school, Pune"
  ]
  return (
    <div>
      {/* this is just a sample data */}
      {
        locations.map(function(elem, idx){
          return <div key={idx} onClick={() => {
            props.setVehiclePanel(true)
            props.setPanelOpen(false);
          }} className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start'>
          <h2 className='bg-[#eee] h-6 flex items-center justify-center w-12 rounded-full'><i className="ri-map-pin-fill"></i></h2>
          <h4 className='font-medium'>{elem}</h4>
        </div>
        })
      }
    </div>
  )
}

export default LocationSearchPanel
