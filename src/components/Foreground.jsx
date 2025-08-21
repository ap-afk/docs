import React, { useRef, useState } from 'react'
import Cards from './Cards'

function Foreground() {
  const ref = useRef(null);
  const data = [
    {desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, quis?", filesize: ".9mb", close: true, tag: {isOpen: true, tagTitle: "Download Now", tagColor:"green"}},
     {desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, quis?", filesize: ".9mb", close: true, tag: {isOpen: false, tagTitle: "Download Now", tagColor:"blue"}},
     {desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, quis?", filesize: ".9mb", close: true, tag: {isOpen: true, tagTitle: "Download Now", tagColor:"green"}}
  ]

  
  useState()
  return (
    <div>
        <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5'>
           {data.map((item, index) => (
            <Cards data={item} refrence={ref} />
           ))}
        </div>
    </div>
  )
}

export default Foreground