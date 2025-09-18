import React from "react";
import { Hero } from "../components/home/Hero";
import { Benefits } from "../components/home/Benefits";
import { Services } from "../components/home/Services";
import { Projects } from "../components/home/Projects";

export const Home = () => {
  return (
    <>
      <Hero />
      <Benefits />
      <Services />
      <Projects />
    </>
  );
};
