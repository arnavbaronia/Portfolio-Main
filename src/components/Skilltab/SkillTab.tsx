import React, { useContext } from "react";
import { store } from "../../App";
import { motion } from "framer-motion";
import returnTabName from "../../utils/Helpers/returnTabName";
import Image from "../Image/Image";
import "./SkillTab.scss";

export interface SkillTabProps {
  topic: string;
}

export default function SkillTab(props: SkillTabProps) {
  const { topic } = props;
  const [state] = useContext(store);

  return (
    <motion.div
      className={`skill-tab-container ${state.darkmode ? "dark-card" : "light-card"}`}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        type: "spring",
        bounce: 0.4,
        delay:
          topic === "libraries" || topic === "prototyping"
            ? 0.35
            : topic === "code"
            ? 0.65
            : 0.05
      }}
    >
      <h3 className={`head ${state.darkmode ? "white" : ""}`}>
        {returnTabName(topic, state.language)}
      </h3>

      {/* Salesforce Development */}
      {topic === "salesforce" && (
        <div className="skill-tab-list">
          <Image source="salesforce" name="Salesforce" />
          <Image source="apex" name="Apex" />
          <Image source="lwc" name="Lightning Web Components" />
          <Image source="soql" name="SOQL" />
          <Image source="agentforce" name="Agentforce" />
          <Image source="sap" name="SAP Integration" />
        </div>
      )}

      {/* Languages */}
      {topic === "languages" && (
        <div className="skill-tab-list languages">
          <Image source="html" name="HTML" />
          <Image source="css" name="CSS" />
          <Image source="javascript" name="JavaScript" />
          <Image source="cpp" name="C++" />
          <Image source="java" name="Java" />
          <Image source="python" name="Python" />
        </div>
      )}

      {/* Frameworks */}
      {topic === "frameworks" && (
        <div className="skill-tab-list">
          <Image source="react" name="React" />
          <Image source="node" name="Node.js" />
          <Image source="express" name="Express.js" />
        </div>
      )}

      {/* Libraries */}
      {topic === "libraries" && (
        <div className="skill-tab-list">
          <Image source="redux" name="Redux" />
          <Image source="framermotion" name="Framer Motion" />
          <Image source="mysql" name="MySQL" />
          <Image source="mongodb" name="MongoDB" />
        </div>
      )}

      {/* Collaborative Tools */}
      {topic === "collaborative" && (
        <div className="skill-tab-list">
          <Image source="git" name="Git" />
          <Image source="github" name="GitHub" />
        </div>
      )}

      {/* Prototyping */}
      {topic === "prototyping" && (
        <div className="skill-tab-list">
          <Image source="figma" name="Figma" />
          <Image source="photoshop" name="Adobe Photoshop" />
        </div>
      )}

      {/* Code Editor */}
      {topic === "code" && (
        <div className="skill-tab-list one-item">
          <Image source="vscode" name="VSCode" />
        </div>
      )}
    </motion.div>
  );
}
