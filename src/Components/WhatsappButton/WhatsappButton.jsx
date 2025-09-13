import React from 'react'
import { Link } from 'react-router-dom'
import whatsapp from "../../assets/social.png"

export default function WhatsappButton() {
  return (
<>
<section>
<Link to="https://wa.me/201145449704" target="_blank"className="bg-[#25D366] z-10 text-white px-1 rounded-3xl text-sm font-bold fixed bottom-5 right-5 flex items-center pe-4"><img src={whatsapp} className="w-[40px]" />Contact Me
</Link></section>
</>
  )
}
