import React, { useState } from 'react'
import Card from "./Components/Card";

function App() {

  const data = [
    {name: "Pooja", profession: "Web Developer", image:"https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", friends: false },
    {name: "Gaurav", profession: "AI Developer", image: "https://plus.unsplash.com/premium_photo-1661765722951-7c001baba43e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Ym95fGVufDB8fDB8fHww", friends: false },
    {name: "Aditya", profession: "Web Developer", image:"https://plus.unsplash.com/premium_photo-1672243483821-5d3855a21809?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJveXxlbnwwfHwwfHx8MA%3D%3D", friends: false },
    {name: "Cheeku", profession: "Cricketer", image:"https://static-files.cricket-australia.pulselive.com/headshots/288/10917-camedia.png", friends: false }
  ];


  const [realdata, setRealData] = useState(data);
  //state jaha banti hai wahi modify ki jaa skti hai
  const handleFriendsButton = (cardindex)=> {
    setRealData((previous)=>{
      return previous.map((item, index)=>{
        if(index === cardindex){
          return {...item, friends: !item.friends}
        }
        return item;
      })
    })
  }


  return (
    <>
      {/* <Card text = "Know More" color = "bg-red-600" />
      <Card text = "Download" color = "bg-blue-700" /> */}

      <div className='w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center'>
        {realdata.map((item, index)=>(

        // <Card image={item.image} name={item.name}  profession={item.profession} />
        // Another way to do this

        <Card key={index} index={index} handleClick={handleFriendsButton} values={item} />

        ))}
      </div>
    </>
  )
}
``
export default App