import React from "react";
import Navbar from "../../subcomponent/Navbar/navbar";
import HeroSubComp from "../../subcomponent/hero/hero";
import Section from "../../subcomponent/componetsSection/section";

const Home = () => {
  return (
    <>
      <div
        className="px-8"
        style={{
          background: "url('https://tailwindui.com/img/beams-home@95.jpg')",
          backgroundRepeat: "no-repeat",
        }}
      >
        <HeroSubComp />
        <Section />
      </div>
    </>
  );
};

export default Home;
