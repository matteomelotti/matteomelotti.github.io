import React from "react";

const Header = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <span className="hero-eyebrow">
          FULL STACK SOFTWARE ENGINEER · VERONA, ITALY
        </span>

        <h1>
          Hi, I'm Matteo.
          <br />I build <span>digital products</span>.
        </h1>

        <p className="hero-description">
          Software developer with 10 years of experience building web and mobile
          applications. Passionate about technology, software engineering and
          exploring the possibilities of AI.
        </p>

        <div className="hero-actions">
          <a href="#work" className="primary-btn">
            Explore my experience
          </a>

          <a
            href="https://www.linkedin.com/in/matteo-melotti/"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            LinkedIn ↗
          </a>
        </div>

        <div className="hero-tech">
          <span>TypeScript</span>
          <span>Node.js</span>
          <span>React</span>
          <span>React Native</span>
          <span>AWS</span>
        </div>
      </div>
    </section>
  );
};

export default Header;
