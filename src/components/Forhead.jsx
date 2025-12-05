import React, { useRef } from 'react'
import Card from './Cardbox'

function Forhead() {
    const ref = useRef(null)
    const data  = [
        {
            decs:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
            file:".8mb",
            close:true,
            tag:{isOpen:true, tagTitle: "Download Now", tagColor:"blue"}
        },
          {
            decs:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
            file:".6mb",
            close:false,
            tag:{isOpen:true, tagTitle: "Download Now", tagColor:"green"}
        },
          {
            decs:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
            file:".2mb",
            close:true,
            tag:{isOpen:false, tagTitle: "Download Now", tagColor:"blue"}
        }
    ]
  return (
   
        <div ref={ref} className='w-full h-screen flex flex-wrap gap-10 top-0 left-0 absolute'>
           {data.map((item, index)=>(
            <Card  data={item} referance={ref}/>
           ))}
        </div>    
    


  )
}

export default Forhead