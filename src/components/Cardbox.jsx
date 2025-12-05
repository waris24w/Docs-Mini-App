import React from 'react'
import { FaFileCode } from "react-icons/fa";
import { HiOutlineDownload } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";

function Card({data, referance}) {
  return (
    <motion.div drag whileDrag={{scale:1.2}} dragConstraints={referance} className='w-50 h-60 py-5 px-3 relative overflow-hidden text-white bg-zinc-400/70 rounded-3xl'>
      <FaFileCode />
      <p>{data.decs}</p>
      <div className='w-full  absolute bottom-0 left-0'>
        <div className='flex justify-between py-3 px-2.5  align-middle text-1xl'>
          <h3>{data.file}</h3>
          <span className='w-7 h-7 bg-zinc-400 flex justify-center align-middle rounded-full'>
            {data.close ? <IoClose  size={"1.5rem"} /> :  <HiOutlineDownload size={"1.5rem"}/> }
          </span>
        </div>
        {data.tag.isOpen ?  <div className={`w-full py-2 flex justify-center align-middle ${data.tag.tagColor === "blue"? "bg-blue-300": "bg-green-300" }`}>
          <h3 className='text-md text-black font-bold'>Download Now</h3>
        </div> : null }
       
      </div>
    </motion.div>

  )
}

export default Card