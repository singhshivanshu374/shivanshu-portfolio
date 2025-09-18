import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaDocker, 
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaBootstrap 
} from 'react-icons/fa'
import { 
  SiJavascript, SiTypescript, SiMongodb, SiExpress, 
  SiMysql, SiPostman, SiVercel, SiTailwindcss, SiRedux 
} from 'react-icons/si'
import './Skills.css'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript', icon: <SiJavascript />, level: 90 },
        { name: 'TypeScript', icon: <SiTypescript />, level: 85 },
        { name: 'Python', icon: <FaPython />, level: 35 },
        { name: 'Java', icon: <FaJava />, level: 40 },
        { name: 'C++', icon: <FaJava />, level: 85 }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: <FaReact />, level: 90 },
        { name: 'Redux', icon: <SiRedux />, level: 85 },
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 88 },
        { name: 'Bootstrap', icon: <FaBootstrap />, level: 85 }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 88 },
        { name: 'Express.js', icon: <SiExpress />, level: 85 },
        { name: 'REST APIs', icon: <FaDatabase />, level: 90 },
        { name: 'Socket.io', icon: <FaNodeJs />, level: 80 }
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'MySQL', icon: <SiMysql />, level: 80 },
        { name: 'SQLite', icon: <FaDatabase />, level: 75 }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, level: 85 },
        { name: 'Docker', icon: <FaDocker />, level: 75 },
        { name: 'Vercel', icon: <SiVercel />, level: 85 },
        { name: 'WebSockets', icon: <FaNodeJs />, level: 80 },
        { name: 'Postman', icon: <SiPostman />, level: 90 }
      ]
    }
  ]

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Skills & Technologies
        </motion.h2>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      duration: 0.5, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <div className="skill-header">
                      <div className="skill-info">
                        <motion.span 
                          className="skill-icon"
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.3 }}
                        >
                          {skill.icon}
                        </motion.span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <motion.span 
                        className="skill-percentage"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 1 + skillIndex * 0.1 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ 
                          duration: 1, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="summary-card">
            <h4>Core Strengths</h4>
            <p>
              MERN Stack development, REST APIs, JWT Authentication, Cloud Deployment, 
              Real-time Communication, Problem-Solving & DSA
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills