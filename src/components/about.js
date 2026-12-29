import React from "react";
import data from "../yourdata";

const About = () => {
  return (
    <section className="section about-container" id="about">
      <div className="container">
        <span className="head">ABOUT ME</span>

        <div className="about-section">
          <div className="content">
            <h2>
              Building software, solving problems and constantly learning.
            </h2>

            <p>
              I'm a Full Stack Software Engineer based in Verona, Italy, with a
              background in building web and mobile applications since 2016.
            </p>

            <p>
              I currently work at BIT Mobility, contributing to the development
              of a mobility platform. My work spans backend services, mobile
              applications, internal tools and cloud infrastructure.
            </p>

            <p>
              I enjoy working across different areas of software engineering,
              understanding how systems fit together and finding practical
              solutions to technical challenges.
            </p>

            <p>
              Outside of work, I'm passionate about road cycling, fitness and
              exploring new technologies, especially AI and local LLMs.
            </p>

            <p className="about-links">
              Find me on{" "}
              <a
                href="https://www.linkedin.com/in/matteo-melotti"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>{" "}
              and{" "}
              <a
                href="https://github.com/matteomelotti"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              .
            </p>
          </div>

          <div className="image-wrapper">
            <img
              className="about-me-img"
              src={data.aboutImage}
              alt="Matteo Melotti"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
