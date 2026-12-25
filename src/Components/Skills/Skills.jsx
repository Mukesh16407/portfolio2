import React from "react";
import {
  FaHtml5,
  FaReact,
  FaJs,
  FaNodeJs,
  FaCss3,
  FaLaptopCode,
  FaServer,
  FaHubspot,
  FaAws,
  FaGithub,
  FaGitAlt,
  FaBootstrap,
  FaCode,
  FaRobot,
  FaLayerGroup,
  FaVial,
  FaCodeBranch,
  FaGoogle,
  FaKey,
} from "react-icons/fa";

import {
  SiRedux,
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiRedis,
  SiMysql,
  SiJest,
  SiJira,
  SiPostman,
  SiSonarqube,
  SiDatadog,
} from "react-icons/si";
import {
  SkillsContainer,
  Col,
  BoxDiv,
  SkillBox,
  SkillBoxText,
  Common,
} from "./Styles";
import { Container, H1 } from "../../SharedStyles/SharedStyles";

import("./skills.css");

const Skills = () => {
  const projects = [
    // Programming Languages
    {
      id: 0,
      project_name: "JavaScript",
      project_desc: <FaJs className="commonIcons" />,
    },
    {
      id: 1,
      project_name: "TypeScript",
      project_desc: <SiTypescript className="commonIcons" />,
    },
    {
      id: 3,
      project_name: "HTML5",
      project_desc: <FaHtml5 className="commonIcons" />,
    },
    {
      id: 4,
      project_name: "CSS3",
      project_desc: <FaCss3 className="commonIcons" />,
    },

    // Frontend Development
    {
      id: 5,
      project_name: "React.js",
      project_desc: <FaReact className="commonIcons" />,
    },
    {
      id: 6,
      project_name: "Next.js",
      project_desc: <SiNextdotjs className="commonIcons" />,
    },
    {
      id: 7,
      project_name: "Redux",
      project_desc: <SiRedux className="commonIcons" />,
    },
    {
      id: 8,
      project_name: "Micro Frontends",
      project_desc: <FaLayerGroup className="commonIcons" />,
    },
    {
      id: 9,
      project_name: "Tailwind CSS",
      project_desc: <SiTailwindcss className="commonIcons" />,
    },
    {
      id: 10,
      project_name: "Bootstrap",
      project_desc: <FaBootstrap className="commonIcons" />,
    },

    // Backend Development
    {
      id: 12,
      project_name: "Node.js",
      project_desc: <FaNodeJs className="commonIcons" />,
    },
    {
      id: 13,
      project_name: "Express.js",
      project_desc: <SiExpress className="commonIcons" />,
    },
    {
      id: 15,
      project_name: "Redis",
      project_desc: <SiRedis className="commonIcons" />,
    },

    // Databases
    {
      id: 16,
      project_name: "MongoDB",
      project_desc: <SiMongodb className="commonIcons" />,
    },
    {
      id: 17,
      project_name: "MySQL",
      project_desc: <SiMysql className="commonIcons" />,
    },

    // Testing
    {
      id: 20,
      project_name: "React Testing Library",
      project_desc: <FaVial className="commonIcons" />,
    },

    // Cloud & DevOps
    {
      id: 21,
      project_name: "AWS",
      project_desc: <FaAws className="commonIcons" />,
    },

    // Developer Tools
    {
      id: 30,
      project_name: "GitHub",
      project_desc: <FaGithub className="commonIcons" />,
    },

    {
      id: 31,
      project_name: "Jira",
      project_desc: <SiJira className="commonIcons" />,
    },
    {
      id: 32,
      project_name: "Postman",
      project_desc: <SiPostman className="commonIcons" />,
    },
    {
      id: 33,
      project_name: "SonarQube",
      project_desc: <SiSonarqube className="commonIcons" />,
    },
    {
      id: 34,
      project_name: "Datadog",
      project_desc: <SiDatadog className="commonIcons" />,
    },

    // Authentication
    {
      id: 35,
      project_name: "Google OAuth 2.0",
      project_desc: <FaGoogle className="commonIcons" />,
    },
    {
      id: 36,
      project_name: "JWT",
      project_desc: <FaKey className="commonIcons" />,
    },
  ];

  const proficiencies = [
    {
      id: 0,
      project_name: "Frontend",
      project_desc: <FaLaptopCode className="commonIcons" />,
    },
    {
      id: 2,
      project_name: "Data Structures",
      project_desc: <FaHubspot className="commonIcons" />,
    },
    {
      id: 1,
      project_name: "Backend",
      project_desc: <FaServer className="commonIcons" />,
    },
  ];

  return (
    <Container className="skills">
      <SkillsContainer>
        <Common>
          <H1>Technologies</H1>
        </Common>
        <Col className="colorTechnologies">
          {projects.map((item) => (
            <BoxDiv key={item.id}>
              <SkillBox>
                {item.project_desc}
                <SkillBoxText>{item.project_name}</SkillBoxText>
              </SkillBox>
            </BoxDiv>
          ))}
        </Col>
        <Common>
          <H1>Proficiencies</H1>
        </Common>
        <Col className="colorProficiencies">
          {proficiencies.map((item) => (
            <BoxDiv key={item.id}>
              <SkillBox>
                {item.project_desc}
                <SkillBoxText>{item.project_name}</SkillBoxText>
              </SkillBox>
            </BoxDiv>
          ))}
        </Col>
      </SkillsContainer>
    </Container>
  );
};

export default Skills;
