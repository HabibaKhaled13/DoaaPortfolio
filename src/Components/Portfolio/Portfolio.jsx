import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import "./Portfolio.module.css";
import { PortfolioContext } from "../../../Context/PortfolioContext";
import { Link } from "react-router-dom";
import backtwo from '../../assets/backtwo.jpg';

export default function Portfolio() {
  const { portfolio } = useContext(PortfolioContext);
  const test = portfolio.slice(0, 6);


  const [rotate, setRotate] = useState({});

  const handleMouseMove = (e, id) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * 20;
    const rotateY = ((x / rect.width) - 0.5) * -20;

    setRotate((prev) => ({ ...prev, [id]: { x: rotateX, y: rotateY } }));
  };

  const handleMouseLeave = (id) => {
    setRotate((prev) => ({ ...prev, [id]: { x: 0, y: 0 } }));
  };

  return (
    <section className="py-10 " id="Portfolio" style={{ backgroundImage: `url(${backtwo})`, backgroundPosition: "center", backgroundSize: "cover" }}>
      <div className="container mx-auto">
<div className=" title flex justify-between mb-8 text-white items-center">
<h2 className='font-bold text-4xl mb-3 mt-4 uppercase '>Portfolio</h2>
<Link to="/allprojects" className="px-5 py-3 rounded-2xl font-bold  bg-[#E06343] ">View All</Link>
</div>


        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {test.map((imgs) => (
            <motion.div
              key={imgs.id}
              className="profile-card p-4 bg-white rounded-xl shadow-lg"
              animate={{
                rotateX: rotate[imgs.id]?.x || 0,
                rotateY: rotate[imgs.id]?.y || 0,
              }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              onMouseMove={(e) => handleMouseMove(e, imgs.id)}
              onMouseLeave={() => handleMouseLeave(imgs.id)}
            >
              <img
                src={imgs.img}
                alt={`portfolio-${imgs.id}`}
                className="rounded-lg w-full md:h-[550px] "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
