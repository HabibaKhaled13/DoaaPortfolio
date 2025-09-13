import React from "react";
import { MdEmail } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";



export default function ContactUs() {
  return (
    <>
      <section className="md:py-[100px] py-12" id="contact-us">
        <div className="container">
          <div className="flex flex-wrap justify-between">
            <div className="details-contact md:w-[48%] w-full">
              <div className="text-details">
              <span className="text-[#E06343] font-bold ">Get in touch</span>
              <h2 className="text-3xl md:text-4xl uppercase mt-4 font-bold mb-4 text-black">
                Ready to Take Your Brand to the Next Level? Let’s Connect!{" "}
              </h2>
              <p className="text-slate-700 mt-2">
                I’m always excited to connect with brands and individuals who
                are looking to grow their presence through creative marketing
                strategies. If you’re interested in working together or just
                want to chat about new ideas, feel free to reach out. Let’s
                create something impactful!
              </p>
              </div>
              <div className="contact-details border-t my-7 border-black">
                <h3 className="text-xl mt-5 mb-4 font-bold">Contact Us</h3>
<ul className=" flex md:gap-x-8  md:flex-nowrap flex-wrap">
  <li className="flex items-center text-lg md:mb-0 mb-3"><MdEmail className="inline mx-2 text-[23px]"/>doaa8777@yahoo.com</li>
    <li className="flex items-center text-lg"><IoMdCall className="inline mx-2 text-[23px]"/>01145449704
</li>
</ul>
<ul className=" flex md:gap-x-8 mt-2 md:flex-nowrap flex-wrap">
    <li className="flex items-center text-lg"><a href="https://www.linkedin.com/in/doaa-yousry-b88aa1215/"><FaLinkedin
 className="inline mx-2 text-[23px]"/>Doaa Yousry</a>
 
</li>
</ul>
              </div>
            </div>
            <form className="md:w-[48%] w-full">
                <div class="mb-5  w-full">
                <input
                  type="text"
                  id="base-input"
                  class="bg-gray-50 border border-gray-300 text-gray-900  rounded-2xl   block w-full p-4"placeholder="Your Name"
                />
              </div>
              <div className="names flex gap-4 justify-between">
                <div class="mb-5 w-full">
                  <input
                    type="email"
                    id="base-input"
                    class="bg-gray-50 border border-gray-300 text-gray-900  rounded-2xl block w-full p-4 " placeholder="Your Email"
                  />
                </div>
                <div class="mb-5  w-full">
                  <input
                    type="tel"
                    id="base-input"
                    class="bg-gray-50 border border-gray-300 text-gray-900  rounded-2xl   block w-full p-4 " placeholder="Your Phone"
                  />
                </div>
              </div>
            
              <div class="mb-5  w-full">
                <input
                  type="text"
                  id="base-input"
                  class="bg-gray-50 border border-gray-300 text-gray-900  rounded-2xl   block w-full p-4   " placeholder="Subject"
                />
              </div>
              <div className="">
                <textarea
                  id="message"
                  rows="4"
                  class="block p-4 w-full  text-gray-900 bg-gray-50 rounded-2xl border border-gray-300      "
                  placeholder="Leave a message..."
                ></textarea>
              </div>
              <button className="w-full p-3 my-6 font-bold bg-[#E06343] text-white rounded-3xl text-[15px]">Submit Now</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
