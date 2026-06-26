import Link from 'next/link'
import React from 'react'

function AllCarsbtn() {
  return (
    <div className='w-full '>
      <Link href={"/cars"}>  <button className=' bg-indigo-400 text-white text-lg font-bold rounded-lg w-full  p-3  cursor-pointer tracking-widest'>Show All Cars</button></Link>
    </div>
  )
}

export default AllCarsbtn