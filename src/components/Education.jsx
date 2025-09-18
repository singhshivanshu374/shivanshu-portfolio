import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaTrophy, FaBook, FaStar } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Engineering - Information Technology",
      institution: "Army Institute of Technology",
      duration: "October 2023 - Present",
      gpa: "9.22 CGPA (Upto 4th Sem)",
      location: "Pune, India",
      status: "Currently Pursuing",
      description: "Pursuing B.E. in Information Technology with excellent academic performance",
      coursework: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (OOPs)",
        "Database Management Systems (DBMS)",
        "Computer Networks",
        "Software Engineering",
        "Web Technologies"
      ],
      achievements: [
        "Maintained outstanding CGPA of 9.22 (Upto 4th Semester)",
        "Active in technical societies and coding competitions",
        "Strong foundation in IT fundamentals and emerging technologies"
      ]
    },
    {
      id: 2,
      degree: "Class XII - Science Stream",
      institution: "Baba Gurukul Academy",
      duration: "2021 - 2022",
      percentage: "84.6%",
      location: "Barabanki, India",
      status: "Completed",
      description: "Completed higher secondary education with focus on Mathematics and Science",
      subjects: [
        "Physics",
        "Chemistry", 
        "Mathematics",
        "Computer Science",
        "English",
        "Hindi"
      ],
      achievements: [
        "Achieved 84.6% in CBSE Board Examinations",
        "Strong performance in Mathematics and Science subjects",
        "Developed foundational knowledge for engineering studies"
      ]
    },
    {
      id: 3,
      degree: "Class X - Secondary Education",
      institution: "Baba Gurukul Academy", 
      duration: "2019 - 2020",
      percentage: "90.4%",
      location: "Barabanki, India",
      status: "Completed",
      description: "Completed secondary education with excellent academic performance",
      subjects: [
        "Mathematics",
        "Science",
        "Social Studies",
        "English",
        "Hindi"
      ],
      achievements: [
        "Achieved outstanding 90.4% in CBSE Board Examinations",
        "Consistent academic excellence throughout secondary education",
        "Strong foundation in core subjects"
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="education" className="section education" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          My academic journey and educational achievements
        </motion.p>

        <motion.div 
          className="education-timeline"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              className="education-item"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="education-card">
                <div className="education-header">
                  <motion.div 
                    className="education-icon"
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <FaGraduationCap />
                  </motion.div>
                  <div className="education-main">
                    <h3 className="degree">{edu.degree}</h3>
                    <h4 className="institution">{edu.institution}</h4>
                    <p className="description">{edu.description}</p>
                  </div>
                  <div className="education-status">
                    <span className={`status-badge ${edu.status === 'Currently Pursuing' ? 'current' : 'completed'}`}>
                      {edu.status}
                    </span>
                  </div>
                </div>

                <div className="education-meta">
                  <div className="meta-item">
                    <FaCalendarAlt />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="meta-item">
                    <FaMapMarkerAlt />
                    <span>{edu.location}</span>
                  </div>
                  <div className="meta-item">
                    <FaStar />
                    <span>{edu.gpa || edu.percentage}</span>
                  </div>
                </div>

                <div className="education-content">
                  <div className="coursework">
                    <h5><FaBook /> {edu.coursework ? 'Key Coursework' : 'Subjects'}</h5>
                    <div className="subjects-grid">
                      {(edu.coursework || edu.subjects)?.map((subject, idx) => (
                        <motion.span
                          key={idx}
                          className="subject-tag"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          {subject}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="achievements">
                    <h5><FaTrophy /> Key Achievements</h5>
                    <ul>
                      {edu.achievements?.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
                        >
                          {achievement}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {index < educationData.length - 1 && (
                <motion.div 
                  className="timeline-connector"
                  initial={{ scaleY: 0 }}
                  animate={inView ? { scaleY: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="education-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="summary-stats">
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <span className="stat-number">9.22</span>
              <span className="stat-label">Current CGPA</span>
            </motion.div>
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <span className="stat-number">90.4%</span>
              <span className="stat-label">Class X Score</span>
            </motion.div>
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <span className="stat-number">84.6%</span>
              <span className="stat-label">Class XII Score</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education