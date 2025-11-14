import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ['Developer', 'Designer', 'Creator', 'Programmer'];

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % words.length;
      const fullText = words[current];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Hi, I'm <span className="name">Siddesh Anil Pingle</span></h1>
        <h2>I'm a <span className="typing-text">{text}</span><span className="cursor">|</span></h2>
        <p>Welcome to my portfolio. I create amazing web experiences with modern technologies.</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View My Work
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </button>
        </div>
      </div>
      <div className="hero-image">
        <div className="image-placeholder " style={{ height: '500px', width: '500px' }}>
          <span> <img src="siddhesh.jpg"alt="Siddesh Anil Pingle" /></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;