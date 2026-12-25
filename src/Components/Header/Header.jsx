import React from "react";
import { HeaderContent, H1, P, A, HeaderButtons, TypeWriterH1 } from "./Styles";
import { Container } from "../../SharedStyles/SharedStyles";
import { Link } from "react-scroll";
import Typewriter from "typewriter-effect";
const Banner = () => {
  return (
    <Container className="home">
      <HeaderContent>
        <div>
          <H1>Hi 👋 I'm Mukesh Kumar</H1>
          <TypeWriterH1>
            <Typewriter
              options={{
                strings: [
                  "A Software Engineer",
                  "A Problem Solver",
                  "A Full Stack Developer",
                ],
                pauseFor: 1500,
                autoStart: true,
                loop: true,
              }}
            />
          </TypeWriterH1>
          <P>
            Full Stack Engineer with 4 years of professional experience building
            scalable enterprise applications. Experienced in application
            architecture, performance optimization, cloud deployment, and CI/CD.
            Skilled in leveraging AI tools for coding, debugging, testing, and
            automation.
          </P>
          <HeaderButtons>
            <A
              target="_blank"
              rel="noreferrer"
              href="https://drive.google.com/file/d/1sq7ypgFTLE_x1dDr069HE7OfLnem4QIA/view?usp=sharing"
            >
              Resume
            </A>
            &nbsp;&nbsp;&nbsp;
            <Link
              activeClass="active"
              to="projects"
              spy={true}
              smooth={true}
              duration={300}
            >
              <A>Projects</A>
            </Link>
          </HeaderButtons>
        </div>
      </HeaderContent>
    </Container>
  );
};

export default Banner;
