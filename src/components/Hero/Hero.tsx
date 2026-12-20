import React, { useContext } from "react";
import "./Hero.scss";
import { motion } from "framer-motion";
import { store } from "../../App";
import scroll from "../../utils/Helpers/scroll";
import playAudio from "../../utils/Helpers/playAudio";

export default function Hero() {
  const [state] = useContext(store);

  return (
    <div className={`container-hero ${state.darkmode ? "dark-bg-1" : "light-bg-1"}`}>
      <div className="anchor" id="hero" />

      <motion.img
        className="img-avatar"
        src={require("../../assets/images/arnav.jpeg")}
        alt="Arnav Baronia"
        initial={{ opacity: 0, y: 350 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.6 }}
      />

      <motion.h2
        className={`${state.darkmode ? "white-opacity" : "light-eyebrow"}`}
        initial={{ opacity: 0, y: 140 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.2,
          opacity: { duration: 0.2, type: "tween" },
          y: { duration: 0.55, type: "spring" },
        }}
      >
        Arnav Alok Baronia
      </motion.h2>

      <motion.h1
        className={`${state.darkmode ? "dark-heading" : "light-heading"}`}
        initial={{ opacity: 0, y: 400 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.29,
          opacity: { duration: 0.2, type: "tween" },
          y: { duration: 0.6, type: "spring" },
        }}
      >
        {state.language === "english"
          ? "Salesforce Developer"
          : "Salesforce Developer"}
      </motion.h1>

      <motion.h4
        className={`${state.darkmode ? "white-opacity-max" : "light-phrase"}`}
        initial={{ opacity: 0, y: 140 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.5,
          opacity: { duration: 0.15, type: "tween" },
          y: { duration: 0.55, type: "spring" },
        }}
      >
        {state.language === "english"
          ? "Analyst at Deloitte, specializing in Salesforce development across Sales Cloud, Service Cloud, and Agentforce. Experienced in Apex, Lightning Web Components, Salesforce automation, and SAP integrations, with a passion for designing and building scalable enterprise solutions."
          : "Analyst at Deloitte, specializing in Salesforce development across Sales Cloud, Service Cloud, and Agentforce. Experienced in Apex, Lightning Web Components, Salesforce automation, and SAP integrations, with a passion for designing and building scalable enterprise solutions."}
      </motion.h4>

      <motion.button
        onClick={() => scroll("about-me")}
        onMouseDown={playAudio}
        onMouseUp={playAudio}
        initial={{ opacity: 0, y: 140 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.7,
          opacity: { duration: 0.15, type: "tween" },
          y: { duration: 0.4, type: "spring" },
        }}
      >
        <h3>
          {state.language === "english"
            ? "Learn More About Me!"
            : "Learn More About Me!"}
        </h3>

        <img
          src={require("../../assets/images/arrow.png")}
          alt="Arrow Icon"
        />
      </motion.button>
    </div>
  );
}
