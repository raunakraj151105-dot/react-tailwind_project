import React from 'react'
import Navbar1 from './Navbar1'
import Pagecontent from './Pagecontent'

const Section1 = (props) => {
  
  return (
    <div >
      <Navbar1 />
      <Pagecontent  users={props.users} />
    </div>
  )
}

export default Section1
