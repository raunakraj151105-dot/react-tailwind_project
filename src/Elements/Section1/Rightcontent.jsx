import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div id = "right" className="
      
      h-full 
      w-3/5 
      py-16 
      px-9 
      flex 
      overflow-x-auto 
      flex-nowrap 
      gap-8
      items-center
    ">
      {props.users.map((elem , index) => (
        <Rightcard
          index={index}
          img={elem.img}
          tag={elem.tag}
          intro={elem.intro}
          color = {elem.color}
        />
      ))}
    </div>
  )
}

export default Rightcontent

