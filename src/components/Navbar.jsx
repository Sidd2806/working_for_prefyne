import React, { useState } from 'react'
import Brandname from "../components/Brandname"
const Navbar = () => {
 const [light,setLight] = useState(false)
 const handleclickbutton =()=>{
    setLight(!light);
 }
  return (
    <div className="flex items-center justify-between w-full pt-5 pl-25 pr-35">
      <Brandname />

      <div className="nav-menu flex gap-14 text-xl  " >
        <button className='cursor-pointer'>Profile</button>
        <button className='cursor-pointer'>Sign Out</button>
        <button onClick={handleclickbutton} className='cursor-pointer'>{light ? "🌚Dark"  :"💡Light "}</button>
      </div>
    </div>
  )
}

export default Navbar
