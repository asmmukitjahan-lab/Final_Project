import React from "react";
import Story from "../components/about/story";
import Stats from "../components/about/stats";
import Team from "../components/about/team";
import Delivery from "../components/shared/delivery";

const page = () => {
  return (
    <div className="pt-8 sm:pt-12 lg:pt-20">
      <div className="container">
        <Story />
        <Stats />
        <Team />
        <Delivery />
      </div>
    </div>
  );
};

export default page;
