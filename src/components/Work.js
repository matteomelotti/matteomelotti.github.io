import React from "react";
import { FaSchool } from "react-icons/fa";
import { MdSchool, MdWork } from "react-icons/md";
import * as classes from "./Experience/Experience.module.css";

const experiences = [
  {
    company: "BIT Mobility",
    url: "https://www.bitmobility.it/",
    role: "Full Stack Software Engineer",
    period: "April 2024 – Present",
    description:
      "Contributing to the development and evolution of a shared mobility platform, working across backend services, mobile applications, internal tools and cloud infrastructure.",
    highlights: [
      "Backend development with TypeScript, Node.js, Express and TypeORM.",
      "Mobile development with React Native and Expo, including native iOS and Android integrations.",
      "Cloud infrastructure and services using AWS, Terraform and Docker.",
      "Database management and optimization with MySQL and Redis.",
      "Application releases, deployments and database migrations.",
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "React Native",
      "Expo",
      "AWS",
      "Terraform",
      "MySQL",
      "Redis",
    ],
  },
  {
    company: "Devinterface",
    url: "https://www.devinterface.com/",
    role: "Full Stack Software Developer",
    period: "December 2016 – March 2024",
    description:
      "Worked on different client projects, contributing to the design, development and maintenance of web applications and backend services.",
    highlights: [
      "Backend development with Ruby on Rails, Node.js and Express.",
      "Frontend development with React, Vue.js, JavaScript and TypeScript.",
      "Design and implementation of REST APIs and database integrations.",
      "Requirements analysis, technical estimates and collaboration with clients.",
      "Application maintenance, releases and technical support.",
    ],
    technologies: [
      "Ruby on Rails",
      "Node.js",
      "Express",
      "React",
      "Vue.js",
      "TypeScript",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
    ],
  },
  {
    company: "BlueMilk",
    url: "https://www.bluemilkdigital.it/en",
    role: "Software Developer",
    period: "June 2016 – November 2016",
    description:
      "My first professional experience in software development, working on web and mobile projects.",
    highlights: [
      "Development of management software.",
      "Development of single-page applications for mobile devices.",
      "Creation of responsive landing pages.",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "PHP"],
  },
];

const education = [
  {
    institution: "University of Padua",
    url: "https://www.unipd.it/en/",
    qualification: "Bachelor's Degree in Astronomy",
    period: "2015",
    description:
      "Academic background covering mathematics, statistics, physics, astrophysics and astronomy.",
  },
  {
    institution: "ITIS G. Marconi",
    url: "https://www.marconiverona.edu.it/",
    qualification: "Technical Diploma in Informatics",
    period: "2006",
    description:
      "Studies focused on programming, databases and computer networks.",
  },
];

const ExperienceCard = ({ experience }) => (
  <article className={classes.timelineEntry}>
    <div className={classes.timelineIcon}>
      <MdWork />
    </div>

    <div className={classes.card}>
      <div className={classes.cardHeader}>
        <div>
          <h3>
            <a href={experience.url} target="_blank" rel="noopener noreferrer">
              {experience.company}
            </a>
          </h3>
          <p className={classes.role}>{experience.role}</p>
        </div>

        <span className={classes.period}>{experience.period}</span>
      </div>

      <p className={classes.description}>{experience.description}</p>

      <ul className={classes.highlights}>
        {experience.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className={classes.technologies}>
        {experience.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </div>
  </article>
);

const EducationCard = ({ item }) => (
  <article className={classes.educationEntry}>
    <div className={classes.educationIcon}>
      <MdSchool />
    </div>

    <div className={classes.educationCard}>
      <div className={classes.cardHeader}>
        <div>
          <h3>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.institution}
            </a>
          </h3>
          <p className={classes.role}>{item.qualification}</p>
        </div>

        <span className={classes.period}>{item.period}</span>
      </div>

      <p className={classes.description}>{item.description}</p>
    </div>
  </article>
);

const Work = () => {
  return (
    <section className="section" id="work">
      <div className={`container ${classes.workContainer}`}>
        <span className={classes.head}>EXPERIENCE</span>

        <div className={classes.timeline}>
          {experiences.map((experience) => (
            <ExperienceCard key={experience.company} experience={experience} />
          ))}
        </div>

        <div className={classes.educationSection}>
          <div className={classes.sectionHeading}>
            <FaSchool />
            <h2>Education</h2>
          </div>

          <div className={classes.educationTimeline}>
            {education.map((item) => (
              <EducationCard key={item.institution} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
