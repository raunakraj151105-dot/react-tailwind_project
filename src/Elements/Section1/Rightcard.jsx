import React from 'react'

const Rightcard = (props) => {
    return (
        <div className='h-full w-70   shrink-0 relative overflow-hidden rounded-3xl'>

            <img className="h-full w-full object-cover " src={props.img} alt="" />
            <div className=' absolute top-0 left-0 h-full w-full  
            flex flex-col   justify-between p-10 '>
                <h2 className='text-2xl bg-slate-200 rounded-full h-10 w-10 flex justify-center items-center font-bold px-1 py-1'>{props.index + 1}</h2>
                <div >
                    <p className='text-white pb-20 font-semibold  text-[16px] leading-6'>{props.tag}</p>
                  <div className='flex justify-between items-center gap-5' >
                        <button  style={{ backgroundColor: props.color }} className='px-7 py-1 text-white  rounded-full text-xl'>{props.intro}</button>
                        <button style={{ backgroundColor: props.color }} className=' text-white px-2 py-1 rounded-full text-xl'><i class="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Rightcard
