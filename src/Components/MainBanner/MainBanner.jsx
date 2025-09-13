import React from 'react'
import styles from './MainBanner.module.css'
import { Link } from 'react-router-dom'
import { FaDownload } from "react-icons/fa";

export default function MainBanner() {
  return (
<>
<main className={`w-full flex items-center justify-center lg:h-screen h-[80vh] ${styles.main}`}>
  <div className="text-center text-white">
    <h1 className="md:text-5xl text-3xl font-bold mb-9 md:leading-tight ">Creative Ideas, Real Results <br/> Strategies That Make <span className='text-[#E06343]'>Brands Shine </span>
</h1>
<div className="btn-contact flex gap-x-2 justify-center">
<Link to="https://wa.me/201145449704" target="_blank"className="bg-[#E06343] md:px-7 md:py-3 py-2 px-5 rounded-3xl text-sm font-bold">Work With Me</Link>
<Link to="../../public/Doaa_Yousry_CV.pdf" target="_blank"className="bg-white flex gap-2 items-center bg-border-[#E06343] border text-[#E06343]  md:px-7 md:py-3 py-2 px-5 rounded-3xl text-sm font-bold">Download my CV<FaDownload />
</Link>

</div>

  </div>
</main>
</>
  )
}
