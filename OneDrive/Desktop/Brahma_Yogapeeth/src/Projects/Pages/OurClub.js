import React from 'react'
import YogaCards from '../Components/YogaCards'
import { club } from '../Config/Data'
import y10 from "../Images/y10.jpg"

const OurClub = () => {
  return (
    <div className='mt-24 flex flex-wrap justify-center gap-14' id='our'>
      <img src={y10} className='h-[520px] w-[380px]' alt='' />

      <div className='h-[400px] w-[650px] flex flex-wrap'>
        <h1 className="text-3xl font-bold mb-4">Welcome to <span class="text-green-600">Brahma Yogapeeth</span></h1>
      <p className="text-gray-600 mb-6">One of the best Yogapeeths in Rishikesh offering authentic yoga training, meditation, and holistic healing.</p>
       
        <div className='flex flex-wrap justify-center'>
          {club.map((it, index) => {
            return (
              <div key={index}>   {/* ✅ key added */}
                <YogaCards 
                  ImgSrc={it.Img} 
                  title={it.title} 
                  desc={it.desc} 
                />                
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
export default OurClub;