import React, { createContext } from 'react'
import img1 from '../src/assets/21.jpg'
import img2 from '../src/assets/30.jpg'
import img3 from '../src/assets/23.jpg'
import img4 from '../src/assets/24.jpg'
import img5 from '../src/assets/31.jpg'
import img6 from '../src/assets/25.jpg'
import img7 from '../src/assets/27.jpg'
import img8 from '../src/assets/28.jpg'
import img9 from '../src/assets/29.jpg'
import img10 from '../src/assets/26.jpg'



export const PortfolioContext = createContext(); 
export default function PortfolioContextProvider(props) {
   const portfolio =
   [{
    id:1,
img:img1,
   },
   {
        id:2,

img:img2
   },
{
        id:3,

img:img3
   },
{
        id:4,

img:img4
   },
   {
        id:5,

img:img5
   },
   {
        id:6,

img:img6
   },
   {
        id:7,

img:img7
   },
   {

        id:8,

img:img8
   },
   {
        id:9,

img:img9
   },
]
  return (
   <>
   <PortfolioContext.Provider value={{portfolio}}>{props.children}</PortfolioContext.Provider>
   </>
  )
}
