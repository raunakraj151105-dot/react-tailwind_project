import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'
const Pagecontent = (props) => {
  return (
    <div className=' h-[90vh] gap-10 px-14 py-2 flex justify-between items-center ' >
       <Leftcontent />
       <Rightcontent  users = {props.users}/>
    </div>
  )
}

export default Pagecontent
