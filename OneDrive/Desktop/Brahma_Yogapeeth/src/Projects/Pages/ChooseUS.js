import React from 'react'
import ChooseCards from '../Components/ChooseCards'
import { choose } from '../Config/Data'
import "../Styles/ChooseUs.css";

const ChooseUS = () => {
  return (
    <div>
      
      <div className='flex flex-wrap justify-center mt-4' id='why'>
        
        <div className='Choose__Desc'>
          <h2 className='choose__title'>Why We Choose US ?</h2>
          {choose.map((it, index) => {
            return (
              // The key should ideally be on the outermost element being mapped.
              <div key={index}> 
                <ChooseCards 
                  ImgSrc={it.Img} 
                  title={it.title} 
                  desc={it.desc} 
                />
              </div>
            )
          })}
        </div>
        {/* Removed the 'Choose__image' division entirely */}
      </div>
    </div>
  )
}
export default ChooseUS;