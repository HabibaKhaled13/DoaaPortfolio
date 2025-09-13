import React from 'react'
import MainBanner from '../MainBanner/MainBanner'
import Portfolio from '../Portfolio/Portfolio'
import AboutMe from '../AboutMe/AboutMe'
import Services from '../Services/Services'
import Logos from '../Logos/Logos'
import ContactUs from '../ContactUs/ContactUs'

export default function Home() {
  return (
<>
<MainBanner/>
<AboutMe/>
<Services/>
<Portfolio/>
<Logos/>
<ContactUs/>
</>
  )
}
