import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaCode, FaUsers, FaCalendarAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const projects = [
    {
      id: 1,
      title: "NutriLens - Smart Food Scanner Web App",
      description: "Built a nutrition-based ingredient list and allergy alerts system as a group project. Implemented a color-coded (Red/Orange/Green) system, helping 100+ users make quick food safety choices. Integrated third-party APIs for comprehensive health tracking achieving 95% accuracy.",
      image: "/api/placeholder/400/250",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js", "REST APIs", "Third-party APIs"],
      features: [
        "Color-coded safety system",
        "Real-time ingredient scanning",
        "Allergy alert notifications",
        "95% accuracy in health tracking"
      ],
      github: "https://github.com/singhshivanshu374/NutriLens",
      live: "https://sapna1906.github.io/demo/",
      duration: "Apr 2025 - June 2025",
      status: "Completed"
    },
    {
      id: 2,
      title: "Astrologer",
      description: "Modern astrology web application providing personalized horoscopes, birth chart analysis, and celestial insights. Features an intuitive interface for exploring zodiac signs, planetary positions, and astrological predictions with beautiful cosmic-themed design and interactive elements.",
      image: "/api/placeholder/400/250",
      tech: ["HTML5", "CSS3", "JavaScript", "Astrology APIs", "Chart.js"],
      features: [
        "Personalized horoscope generation",
        "Birth chart analysis",
        "Zodiac sign compatibility",
        "Daily predictions",
        "Cosmic-themed UI design",
        "Interactive celestial charts"
      ],
      github: "https://github.com/singhshivanshu374/Astrologer",
      live: "https://singhshivanshu374.github.io/Astrologer/",
      duration: "Frontend Project",
      status: "Completed"
    },
    {
      id: 3,
      title: "Snake Game",
      description: "Classic Snake Game built with HTML5 Canvas and vanilla JavaScript. Features smooth gameplay, score tracking, responsive controls, and collision detection. A nostalgic game experience with modern web technologies and clean, intuitive design.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      tech: ["HTML5", "CSS3", "JavaScript", "Canvas API", "Game Logic"],
      features: [
        "Smooth canvas-based graphics",
        "Real-time collision detection",
        "Score tracking system",
        "Responsive keyboard controls",
        "Game over & restart functionality",
        "Clean, retro design"
      ],
      github: "https://github.com/singhshivanshu374/SnakeGame",
      live: "https://singhshivanshu374.github.io/SnakeGame/",
      duration: "Frontend Project",
      status: "Completed"
    },
    {
      id: 4,
      title: "Tic-Tac-Toe Game",
      description: "Interactive Tic-Tac-Toe game with intelligent game logic and beautiful UI. Features player vs player mode, win detection algorithms, and smooth animations. Built with vanilla JavaScript showcasing core programming concepts and DOM manipulation skills.",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      tech: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation", "Game Logic"],
      features: [
        "Interactive game board",
        "Smart win detection algorithm",
        "Player vs Player mode",
        "Game reset functionality",
        "Responsive design",
        "Clean, modern UI"
      ],
      github: "https://github.com/singhshivanshu374/Tic-Tac-Toe",
      live: "https://singhshivanshu374.github.io/Tic-Tac-Toe/",
      duration: "Frontend Project",
      status: "Completed"
    },
    {
      id: 5,
      title: "QuickChat - Real-Time Chat Application",
      description: "Designed and developed a WhatsApp-like chat application using MERN Stack with Socket.io, supporting login/signup, friend requests, and real-time messaging. Implemented media sharing (images, videos, audio) with Cloudinary integration, ensuring seamless file uploads. Built responsive UI with React.js & Bootstrap, ensuring cross-device compatibility & instant push notifications.",
      image: "/images/projects/quickchat-screenshot.png",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Cloudinary", "Bootstrap"],
      features: [
        "Real-time messaging with Socket.io",
        "Friend request system",
        "Media sharing capabilities",
        "Cross-device compatibility",
        "Push notifications"
      ],
      github: "https://github.com/singhshivanshu374/real-time-chat-app",
      live: "#",
      duration: "July 2024 - Aug 2025",
      status: "Completed"
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with React and Framer Motion. Features smooth animations, dark/light theme toggle, and optimized performance. Showcases projects, skills, and achievements with an intuitive user experience.",
      image: "/api/placeholder/400/250",
      tech: ["React.js", "Framer Motion", "CSS3", "Responsive Design"],
      features: [
        "Modern UI/UX design",
        "Smooth animations",
        "Theme toggle functionality",
        "Mobile responsive",
        "Performance optimized"
      ],
      github: "https://github.com/singhshivanshu374",
      live: "#",
      duration: "Sep 2025 - Present",
      status: "In Progress"
    }
  ]

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Featured <span style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Projects</span>
          </h2>
          
          <p className="section-subtitle">
            Showcasing my passion for creating innovative solutions
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <div className="project-visual-header">
                <motion.div 
                  className="project-icon"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    animate={{ 
                      y: [0, -5, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    <FaCode />
                  </motion.div>
                </motion.div>
                <motion.div 
                  className="project-overlay"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="project-links">
                    <motion.a 
                      href={project.github} 
                      className="project-link" 
                      aria-label="View GitHub"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaGithub />
                    </motion.a>
                    <motion.a 
                      href={project.live} 
                      className="project-link" 
                      aria-label="View Live Demo"
                      whileHover={{ scale: 1.2, rotate: -5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                  </div>
                </motion.div>
              </div>

              <div className="project-content">
                <motion.h3 
                  className="project-title"
                  whileHover={{ 
                    scale: 1.02,
                    color: "#3b82f6"
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {project.title}
                </motion.h3>
                
                <div className="project-meta">
                  <motion.div 
                    className="meta-item"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FaCalendarAlt />
                    <span>{project.duration}</span>
                  </motion.div>
                  <motion.div 
                    className={`status ${project.status.toLowerCase().replace(' ', '-')}`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {project.status}
                  </motion.div>
                </div>

                <motion.p 
                  className="project-description"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {project.description}
                </motion.p>



                <motion.div 
                  className="project-tech"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: (index * 0.1) + 0.2 }}
                >
                  <h4>Technologies Used:</h4>
                  <div className="tech-tags">
                    {project.tech.map((tech, idx) => (
                      <motion.span 
                        key={idx} 
                        className="tech-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (idx * 0.05) }}
                        whileHover={{ 
                          scale: 1.1,
                          y: -2,
                          boxShadow: "0 5px 15px rgba(59, 130, 246, 0.3)"
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  className="project-actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: (index * 0.1) + 0.4 }}
                  style={{ marginTop: 'auto' }}
                >
                  <motion.a 
                    href={project.github} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    whileHover={{ 
                      scale: 1.05, 
                      y: -3,
                      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <FaGithub />
                    </motion.div>
                    View Code
                  </motion.a>
                  {project.live !== "#" && (
                    <motion.a 
                      href={project.live} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      whileHover={{ 
                        scale: 1.05, 
                        y: -3,
                        boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <FaExternalLinkAlt />
                      </motion.div>
                      Live Demo
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="projects-note"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p>More projects available on my <a href="https://github.com/singhshivanshu374" target="_blank" rel="noopener noreferrer">GitHub profile</a></p>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects