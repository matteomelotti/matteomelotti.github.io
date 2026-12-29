import React from "react";
import Layout from "../components/layout";
import SEO from "../components/seo";
import About from "../components/About";
import Header from "../components/Header";
import Skills from "../components/skills";
import Work from "../components/Work";
import Projects from "../components/Projects";
import Footer from "../components/Footer";

const IndexPage = () => (
  <Layout>
    <SEO title="Matteo Melotti Website" />
    <Header />
    <About />
    <Work />
    <Projects />
    {/* <Skills /> */}
    <Footer />
  </Layout>
);

export default IndexPage;
