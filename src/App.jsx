import React from 'react'
import Section1 from './Elements/Section1/Section1'
import Section2 from './Elements/Section2/Section2'


const users = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsJTIwbGFkeXxlbnwwfHwwfHx8MA%3D%3D',
    tag: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem omnis, voluptatem dolores maxime nisi tempore.",
    intro: "Satisfied",
    color : 'royalblue'

  },
  {
    img: 'https://images.unsplash.com/photo-1718358344061-fc5b9f7e8ea9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsJTIwc3R1ZHklMjBsYWR5fGVufDB8fDB8fHww',
    tag: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia quasi harum cupiditate! Illum dolores error excepturi.",
    intro: "Underserved",
    color : 'orange'
  },
  {
    img: 'https://images.unsplash.com/photo-1660128355607-2a311a8acfa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2Zlc3Npb25hbCUyMHN0dWR5JTIwbGFkeXxlbnwwfHwwfHx8MA%3D%3D',
    tag: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ea, natus molestias! Dolorum dolor ipsa veniam nobis repellendus?",
    intro: "UnderBanked",
    color : 'pink'
  },
  {
    img: "https://images.unsplash.com/photo-1669649803051-535705baecd0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9kZWxzJTIwc3R1ZGluZyUyMHdpdGglMjBibHVlJTIwYmFja3JvdW5kfGVufDB8fDB8fHww",
    tag: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.",
    intro: "Unbanked",
    color : 'lightseagreen'


  },

]
const App = () => {
  return (
    <div>
      <Section1
        users={users} />
      <Section2 />
    </div>
  )
}

export default App
