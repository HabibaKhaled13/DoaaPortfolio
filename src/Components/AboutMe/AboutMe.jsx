import React from "react";
import about from "../../assets/about.png";

export default function AboutMe() {
  return (
    <>
      <section className="bg-neutral-100 py-20" id="about-me">
        <div className="container">
     <div className="flex lg:flex-nowrap flex-wrap justify-between">
  <div className="md:w-[48%] w-full mb-6 md:mb-0">
    <img src={about} className="w-full" />
  </div>
  <div className="md:w-[48%] w-full text-gray-900 ">
    <span className='text-[#E06343] font-bold '>About Myself</span>
    <h2 className="text-3xl md:text-4xl uppercase mt-4 font-bold mb-4 text-black">
Content Creator & Social Media Specialist    </h2>
    <p className="m">b-2
      I’m Doaa, a Content Creator & Social Media Specialist with around one year of experience.
    </p>
    <p className="mb-2">
      I’ve worked across E-commerce, restaurants, agencies, and local brands.
    </p>
    <p className="mb-2">
      My skills include scriptwriting, content creation, copywriting, social media strategies,
      competitor analysis, and using Meta Business Suite & Canva.
    </p>
    <p>
      I’m passionate about bringing a unique creative touch to every account I manage, and I’m
      always eager to learn, grow, and explore new ideas in the field.
    </p>

    <h3 className="text-2xl font-bold uppercase mt-6 mb-4 ">Skills</h3>
    <ul className="list-disc pl-5 space-y-2">
      <li>Content Creation & Copywriting - Competitor Analysis & Market Research - Presentation Skills
</li>
<li>Strategic Planning - Communication & Teamwork - Creativity
</li>
<li>Tools: Canva, PowerPoint, Excel, Word</li>
    </ul>
  </div>
</div>

        </div>
      </section>
    </>
  );
}
