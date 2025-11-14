import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Hello! I'm a passionate developer</h3>
            <p>
              I'm a dedicated web developer with a passion for creating innovative and user-friendly 
              digital experiences. With expertise in modern web technologies, I enjoy turning complex 
              problems into simple, beautiful, and intuitive solutions.
            </p>
            <p>
              My journey in web development started with curiosity and has evolved into a career 
              where I continuously learn and adapt to new technologies. I believe in writing clean, 
              efficient code and creating applications that not only look great but also provide 
              excellent user experiences.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>50+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>2+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>100%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-container">
              <div className="image-placeholder">
                <span>About Image</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;