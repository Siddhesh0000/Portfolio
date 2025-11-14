import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'A full-stack e-commerce platform built with React and Node.js',
      image: 'project1.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      category: 'web',
      github: 'https://github.com/yourusername/ecommerce',
      live: 'https://your-ecommerce-site.com'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app for managing tasks and projects',
      image: 'project2.jpg',
      technologies: ['React', 'Firebase', 'CSS3'],
      category: 'web',
      github: 'https://github.com/yourusername/task-manager',
      live: 'https://your-task-app.com'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather application with location-based forecasts',
      image: 'project3.jpg',
      technologies: ['JavaScript', 'API', 'HTML5', 'CSS3'],
      category: 'web',
      github: 'https://github.com/yourusername/weather-app',
      live: 'https://your-weather-app.com'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Responsive portfolio website showcasing my work',
      image: 'project4.jpg',
      technologies: ['React', 'CSS3', 'JavaScript'],
      category: 'web',
      github: 'https://github.com/yourusername/portfolio',
      live: 'https://your-portfolio.com'
    },
    {
      id: 5,
      title: 'Mobile App UI',
      description: 'Modern mobile app interface design',
      image: 'project5.jpg',
      technologies: ['React Native', 'JavaScript'],
      category: 'mobile',
      github: 'https://github.com/yourusername/mobile-app',
      live: '#'
    },
    {
      id: 6,
      title: 'Data Visualization',
      description: 'Interactive charts and graphs for data analysis',
      image: 'project6.jpg',
      technologies: ['Python', 'D3.js', 'JavaScript'],
      category: 'data',
      github: 'https://github.com/yourusername/data-viz',
      live: 'https://your-data-viz.com'
    }
  ];

  const categories = ['all', 'web', 'mobile', 'data'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">Here are some of my recent works</p>

        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <span>Project Image</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <span>GitHub</span>
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;