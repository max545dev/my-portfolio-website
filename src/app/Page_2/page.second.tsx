import React from 'react'
import Stack from "./page.stack";
import Author from "./page.author";
import Tech from "./page.tech";
import Location from "./page.location";

const Page_2 = () => {
  return (
    <div className='page_2'>
      <div>
        <div className='page_2_up'>
          <div>
            <Author/>
          </div>
          <div>
            <Stack/>
          </div>
        </div>
        <div>
          <Tech/>
        </div>
      </div>
      <div className='page_2_down'>
        <div>
          <Location/>
        </div>
      </div>
    </div>
  )
}

export default Page_2
