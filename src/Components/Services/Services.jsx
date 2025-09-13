import React from 'react'
import img1 from "../../assets/img1.png"
import img2 from "../../assets/img2.png"
import img3 from "../../assets/img3.png"
import img4 from "../../assets/img4.png"

export default function Services() {
  return (
   <>
   <section className='md:py-[100px] py-12' id='services'>
    <div className="container">
      <div className="flex flex-wrap justify-between">
<div className=" md:w-2/5 w-full">
<span className='text-[#E06343] font-bold '>What I do</span>
<h2 className='font-bold text-4xl mb-3 mt-4 uppercase'>Services Tailored for Your Brand</h2>
<p className='text-slate-700 md:mb-0 mb-4'>We provide tailored marketing strategies to help your brand stand out, connect with the right audience, and achieve measurable growth.</p>
</div>
<div className="md:w-[51%] w-full">
<div className="border-t flex gap-x-5 items-center py-3">
<img src={img1} className="w-[13%]"/>
<p>Developing social media strategies and monthly content plans.
</p>
</div>
<div className="border-t flex gap-x-5 items-center py-3">
<img src={img2} className="w-[13%]"/>
<p>Creating and curating engaging content for different platforms.
</p>
</div>
<div className="border-t flex gap-x-5 items-center py-3">
<img src={img3} className="w-[13%]"/>
<p>Conducting competitor analysis to identify opportunities and trends.
</p>
</div>
<div className="border-t flex gap-x-5 items-center py-3">
<img src={img4} className="w-[13%]"/>
<p>Managing and growing pages on Facebook, Instagram, LinkedIn, and Tik
</p>
</div>
</div>

      </div>
    </div>
   </section>
   </>
  )
}
