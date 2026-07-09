import React, { useState } from 'react';
import data from '../assets/data';
import { FaChevronUp,FaChevronDown  } from "react-icons/fa";

const Accordian = () => {
    const accorData = data;
    const [openIndex, setOpenIndex] = useState(null);


    // handler function
    const openHandler = (index) =>{
        setOpenIndex(openIndex == index?null:index);
    }

  return (
    <div className="accordion-container">
        {
            accorData.map((item,index) => (
                <div className='accordian-box' key={item.id} onClick={()=>openHandler(index)} >
                    <div className='accordian-title'>
                        <h4>{item.title}</h4>
                        <span>{openIndex === index ? <FaChevronUp /> : <FaChevronDown />}</span>
                    </div>
                    {openIndex === index && 
                        <div className='accordian-content'>
                            <p>{item.content}</p>
                        </div>}
                    
                </div>
            ))
        }
    </div>
  )
}

export default Accordian;