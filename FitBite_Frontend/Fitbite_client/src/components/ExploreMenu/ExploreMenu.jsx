import React, { useEffect, useRef } from 'react'
import { category } from '../../assets/assets'
import './ExploreMenu.css'
const ExploreMenu = () => {

  const menRef= useRef(null);
  const scrollLeft=()=>
  {
    menRef.current.scrollBy({left: -200,behavior:'smooth'})

  }
  const scrollRight=()=>
  {
    menRef.current.scrollBy({left: 200,behavior:'smooth'})

  }
    return (
        <div className="explore-menu position-relative">
            <h1 className="d-flex align-items-center justify-content-between" id='para'> 
                Explore Our Menu
                <div className="d-flex">
                    <i className='bi bi-arrow-left-circle scroll-icon' onClick={scrollLeft}></i>
                    <i className='bi bi-arrow-right-circle scroll-icon'  onClick={scrollRight}></i>
                </div>
            </h1>

            <p id='para'>Explore curated lists of dishes from top categories</p>

            <div className="d-flex justify-content-between gap-4 overflow-auto explore-menu-list" ref={menRef}>
                {
                    category.map((item, index) => {
                        return (
                            <div  key={index} className="text-center explore-menu-list-item">
                            <img src={item.icon} alt=""  className="rounded-circle explore-menu-image" />
                              <p className='mt-2 fw-bold' >{item.category}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}


export default ExploreMenu
