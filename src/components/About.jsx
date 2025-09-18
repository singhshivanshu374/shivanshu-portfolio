import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="image-wrapper">
              <div className="profile-image">
                <img 
                  src="/images/shivanshu-profile.jpg" 
                  alt="Shivanshu Singh - Full Stack Developer" 
                  className="profile-img"
                  onError={(e) => {
                    console.log('Image not found, showing fallback');
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="profile-placeholder">
                        <div class="avatar-icon">
                          <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                          </svg>
                        </div>
                        <span class="avatar-text">Shivanshu Singh</span>
                        <span class="avatar-subtitle">Full Stack Developer</span>
                      </div>
                    `;
                  }}
                />
              </div>
              <div className="image-bg"></div>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="about-intro">
              I'm a passionate <strong>Full-Stack Developer</strong> from Pune, Maharashtra, 
              with expertise in building scalable applications using the MERN stack.
            </p>

            <p className="about-description">
              Currently pursuing my Bachelor of Engineering in Information Technology at 
              Army Institute of Technology, where I maintain an impressive 9.22 CGPA. 
              My journey in software development has been driven by curiosity and a constant 
              desire to solve complex problems.
            </p>

            <p className="about-description">
              I have successfully solved over 500 DSA problems on platforms like LeetCode 
              and CodeForces, which has strengthened my problem-solving abilities and 
              algorithmic thinking. My experience spans across modern web technologies, 
              cloud deployment, and real-time communication systems.
            </p>

            <div className="about-highlights">
              <div className="highlight">
                <h4>🎯 Focus Areas</h4>
                <p>Full-Stack Development, Problem Solving</p>
              </div>
              <div className="highlight">
                <h4>� Core Strengths</h4>
                <p>MERN Stack, REST APIs, JWT/OAuth, Cloud Deployment (Vercel, Docker, CI/CD), Real-time Communication (Socket.io, WebSockets), Problem-Solving & DSA</p>
              </div>
              <div className="highlight">
                <h4>🎓 Education</h4>
                <p>Information Technology at Army Institute of Technology</p>
              </div>
            </div>

            <div className="personal-info">
              <div className="info-item">
                <span className="info-label">Location:</span>
                <span className="info-value">Pune, Maharashtra</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">singhshivanshu374@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone:</span>
                <span className="info-value">+91-6386760551</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About