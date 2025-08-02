import React from "react";
import Heroimg from "../img/Hero.avif";
const Hero = () => {
  return (
    <div
      className="w-full min-h-screen 
    bg-cover bg-center 
    flex items-center justify-end p-6 "
      style={{ backgroundImage: `url(${Heroimg})` }}
    >
      <div className="flex flex-col w-full sm:w-[80%] md:w-[37rem] h-auto bg-[#FFF3E3] p-15 ">
        <h1>New Arrival</h1>

        <p
          className=" "
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "3.25rem",
            lineHeight: "4.0625rem",
            color: "#B88E2F",
          }}
        >
          Discover our <br />
          New Collection
        </p>
        <p>
          Our new collection is here! Explore the latest trends and styles that
          will elevate your wardrobe. Shop now and be the first to flaunt the
          newest arrivals!
        </p>
        <button className="bg-[#B88E2F] w-[40%] text-white px-2 py-4 rounded-md mt-4">
          Shop Now
        </button>
      </div>
      
    </div>
  );
};

export default Hero;
