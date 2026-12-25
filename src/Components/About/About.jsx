import React from "react";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

import {
  AboutDiv,
  Column,
  Img,
  AboutInfo,
  AboutInfoP,
  HeaderUl,
  HeaderLi,
  JelloHori,
} from "./Styles";

import { Container, H1 } from "../../SharedStyles/SharedStyles";
const socialMediaLinks = [
  {
    id: 0,
    link: "https://www.linkedin.com/in/mukesh-kumar-464273229/",
    icon: <FaLinkedin />,
  },
  {
    id: 1,
    link: "https://github.com/Mukesh16407",
    icon: <FaGithub />,
  },
  {
    id: 2,
    link: "https://twitter.com/mkvermashk",
    icon: <FaTwitter />,
  },
];
const About = () => {
  return (
    <Container className="about">
      <AboutDiv>
        <Column>
          <Img src="images/my-avatar.png" alt="my image" />
        </Column>
        <Column>
          <H1>About Me</H1>
          <AboutInfo>
            <AboutInfoP>
              I'm a Full Stack Engineer with 4 years of professional experience
              building scalable, user-focused web applications. My expertise
              spans frontend and backend development, Micro Frontend
              Architecture, application architecture, API integration, and cloud
              deployment. I enjoy solving complex engineering challenges,
              optimizing application performance, and building reusable,
              maintainable solutions. I also leverage AI-powered development
              tools to improve coding efficiency, debugging, and test
              automation. I'm passionate about continuous learning, exploring
              modern technologies, and collaborating with teams to deliver
              impactful software solutions.
            </AboutInfoP>
          </AboutInfo>
          <HeaderUl>
            {socialMediaLinks.map((item) => (
              <JelloHori key={item.id}>
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  <HeaderLi>{item.icon}</HeaderLi>
                </a>
              </JelloHori>
            ))}
          </HeaderUl>
        </Column>
      </AboutDiv>
    </Container>
  );
};

export default About;
