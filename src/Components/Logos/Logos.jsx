import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import logo1 from "../../assets/1.png";
import logo2 from "../../assets/2.png";
import logo3 from "../../assets/3.png";
import logo4 from "../../assets/4.png";
import logo5 from "../../assets/5.png";
import logo6 from "../../assets/6.png";

import { Autoplay } from "swiper/modules";

export default function Logos() {
  return (
    <>
      <section className="md:py-20 py-12 ">
        <div className="container">
          <div className="text text-center">
            <span className="text-[#E06343] font-bold">My Clients</span>
            <h2 className="font-bold text-3xl md:text-4xl mb-3 mt-4 uppercase">
              Brands I’ve Worked With
            </h2>
            <p className="text-slate-700 md:px-12 ">
              Throughout my career, I’ve had the opportunity to collaborate with
              several clients and companies, helping them achieve their goals
              with tailored solutions.
            </p>
          </div>

          <div className="py-10">
            <Swiper
              slidesPerView={5}
              spaceBetween={20}
              loop={true}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
              }}
              speed={3000}
              modules={[Autoplay]}
              className="mySwiper"
               breakpoints={{
    0: {       
      slidesPerView: 2,
    },
    640: {    
      slidesPerView: 2,
    },
    768: {      
      slidesPerView: 3,
    },
    1024: {     
      slidesPerView: 5,
    },
  }}
            >
              <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo1} alt="logo1" />
              </SwiperSlide>
              <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo2} alt="logo2" />
              </SwiperSlide>
              <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo3} alt="logo3" />
              </SwiperSlide>
              <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo4} alt="logo4" />
              </SwiperSlide>
              <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo5} alt="logo5" />
              </SwiperSlide>
                       <SwiperSlide className="shadow-lg my-3 shadow-black/25 p-2 rounded-lg">
                <img src={logo6} alt="logo6" />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}
