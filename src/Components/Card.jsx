import React from 'react'

// function Card({image, name, profession}) {/
// Another way to do this

function Card({values, handleClick, index}){
  const {name, image, profession, friends} = values;
  return (

  //   <button className={`px-3 py-1 ${color} text-zinc-100 text-xs rounded m-2`}>
  //     {text}
  //   </button>

  <div className='w-52 bg-zinc-100 rounded-md overflow-hidden'>
    <div className='w-full h-40 bg-blue-500'>
      <img className='w-full h-full object-cover object-[center_top]' src={image} alt="" />
    </div>
    <div className='w-full p-3'>
      <h3 className='text-xl font-semibold'>{name}</h3>
      <h5 className='text-xs'>{profession}</h5>
      <button onClick={()=>handleClick(index)} className={`mt-4 px-3 py-1 text-xs text-white ${friends ? "bg-green-500" : "bg-blue-500"} font-semiblod rounded-md`}>{friends === true ? "Friends" : "Add Friends"}</button>
    </div>
  </div>

  )
}

export default Card