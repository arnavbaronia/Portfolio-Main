import React, { useContext } from 'react';
import { store } from '../../App';
import { motion } from 'framer-motion';
import './IntroCards.scss';

export default function IntroCards() {
  const [state] = useContext(store);

  return (
    <div className="container-intro">
      <section className={`left-intro big-card ${state.darkmode ? "dark-card" : "light-card"}`}>
        <h3 className={`${state.darkmode ? "dark-heading" : "light-heading"}`}>
          {state.language === "english"
            ? "Salesforce Developer | Analyst at Deloitte"
            : "Salesforce Developer | Analyst at Deloitte"}
        </h3>

        <p className={`${state.darkmode ? "dark-eyebrow" : "light-eyebrow"}`}>
          {state.language === "english"
            ? "Currently working as an Analyst at Deloitte, building enterprise Salesforce solutions across Sales Cloud, Service Cloud, and Agentforce. Experienced in developing scalable applications using Apex, Lightning Web Components (LWC), Salesforce Flows, and REST APIs. Contributing to greenfield Salesforce implementations, including end-to-end solution designing and SAP integrations for enterprise business processes. With a background in full-stack development using React.js, Node.js, and MongoDB, I bring a strong foundation in software engineering and a passion for building innovative, technology-driven solutions."
            : "Salesforce Developer | Analyst at Deloitte, building enterprise solutions using Sales Cloud, Service Cloud, Agentforce, Apex, LWC, Salesforce Flows, and SAP integrations. Experienced in full-stack development and end-to-end solution designing."}
        </p>
      </section>

      <section className="right-intro">

        <motion.div
          className={`small-card ${state.darkmode ? "dark-card" : "light-card"}`}
          initial={{ scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="card-top">
            <h2 className="num green">350</h2>
            <h2 className="sign green-sign">+</h2>
          </div>

          <h4 className={`${state.darkmode ? "dark-eyebrow" : "light-eyebrow"}`}>
            {state.language === "english" ? "Problems Solved" : "Problems Solved"}
          </h4>
        </motion.div>

        <motion.div
          className={`small-card ${state.darkmode ? "dark-card" : "light-card"}`}
          initial={{ scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="card-top">
            <h2 className="num green">5</h2>
            <h2 className="sign green-sign">+</h2>
          </div>

          <h4 className={`${state.darkmode ? "dark-eyebrow" : "light-eyebrow"}`}>
            {state.language === "english" ? "Projects" : "Projects"}
          </h4>
        </motion.div>

        <motion.div
          className={`small-card ${state.darkmode ? "dark-card" : "light-card"}`}
          initial={{ scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="card-top">
            <h2 className="num purple">4</h2>
            <h2 className="sign purple-sign">+</h2>
          </div>

          <h4 className={`${state.darkmode ? "dark-eyebrow" : "light-eyebrow"}`}>
            {state.language === "english" ? "Internships" : "Internships"}
          </h4>
        </motion.div>

        <motion.div
          className={`small-card ${state.darkmode ? "dark-card" : "light-card"}`}
          initial={{ scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="card-top">
            <h2 className="num red">100</h2>
            <h2 className="sign percent red-sign">%</h2>
          </div>

          <h4 className={`${state.darkmode ? "dark-eyebrow" : "light-eyebrow"}`}>
            {state.language === "english" ? "Passion" : "Passion"}
          </h4>
        </motion.div>

      </section>
    </div>
  );
}
