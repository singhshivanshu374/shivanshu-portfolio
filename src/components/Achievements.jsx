import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaTrophy, FaMedal, FaAward, FaStar, FaUsers, FaCode, FaGraduationCap } from 'react-icons/fa'
import './Achievements.css'

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const achievements = [
    {
      id: 1,
      icon: <FaGraduationCap />,
      title: "UdChalo Best Student Award",
      description: "Awarded UdChalo Best Student Award (Rs.20,000) & PMSS Best Academic Award (Rs.30,000) in 2024 for academic excellence (CGPA 9.22)",
      category: "Academic Excellence",
      year: "2024",
      amount: "Rs. 50,000",
      color: "#3b82f6"
    },
    {
      id: 2,
      icon: <FaTrophy />,
      title: "World History Quiz Champion",
      description: "Won 1st Prize in World History Quiz (DDQ Club, AIT) among 100+ participants",
      category: "Competition",
      year: "2024",
      participants: "100+",
      color: "#f59e0b"
    },
    {
      id: 3,
      icon: <FaCode />,
      title: "Project-Based Learning Excellence",
      description: "Secured 2nd Prize in Project-Based Learning (Year 2) for an innovative MERN Stack solution",
      category: "Technical Project",
      year: "2024",
      position: "2nd Place",
      color: "#10b981"
    },
    {
      id: 4,
      icon: <FaStar />,
      title: "Sports Championship",
      description: "Champion in Volleyball & Kabaddi at AIT Annual Sports Aakriti (2023)",
      category: "Sports",
      year: "2023",
      sports: ["Volleyball", "Kabaddi"],
      color: "#ef4444"
    },
    {
      id: 5,
      icon: <FaMedal />,
      title: "Academic Consistency",
      description: "Maintained consistent academic performance with 9.22 CGPA throughout engineering",
      category: "Academic",
      year: "2023-Present",
      cgpa: "9.22",
      color: "#8b5cf6"
    },
    {
      id: 6,
      icon: <FaCode />,
      title: "DSA Problem Solving",
      description: "Successfully solved 500+ Data Structures and Algorithms problems on various coding platforms",
      category: "Coding",
      year: "2023-Present",
      problems: "500+",
      color: "#06b6d4"
    }
  ]

  return (
    <section id="achievements" className="section achievements" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Achievements & Awards
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              className="achievement-card"
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              whileHover={{ 
                y: -10, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              style={{ '--accent-color': achievement.color }}
            >
              <div className="achievement-header">
                <motion.div 
                  className="achievement-icon" 
                  style={{ background: achievement.color }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 10,
                    boxShadow: `0 0 20px ${achievement.color}40`
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {achievement.icon}
                </motion.div>
                <div className="achievement-meta">
                  <span className="achievement-category">{achievement.category}</span>
                  <span className="achievement-year">{achievement.year}</span>
                </div>
              </div>

              <div className="achievement-content">
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>

                <div className="achievement-details">
                  {achievement.amount && (
                    <div className="detail-item">
                      <span className="detail-label">Prize Money:</span>
                      <span className="detail-value">{achievement.amount}</span>
                    </div>
                  )}
                  {achievement.participants && (
                    <div className="detail-item">
                      <span className="detail-label">Participants:</span>
                      <span className="detail-value">{achievement.participants}</span>
                    </div>
                  )}
                  {achievement.position && (
                    <div className="detail-item">
                      <span className="detail-label">Position:</span>
                      <span className="detail-value">{achievement.position}</span>
                    </div>
                  )}
                  {achievement.cgpa && (
                    <div className="detail-item">
                      <span className="detail-label">CGPA:</span>
                      <span className="detail-value">{achievement.cgpa}</span>
                    </div>
                  )}
                  {achievement.problems && (
                    <div className="detail-item">
                      <span className="detail-label">Problems Solved:</span>
                      <span className="detail-value">{achievement.problems}</span>
                    </div>
                  )}
                  {achievement.sports && (
                    <div className="detail-item">
                      <span className="detail-label">Sports:</span>
                      <span className="detail-value">{achievement.sports.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="achievement-overlay"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="achievements-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-icon">
                <FaTrophy />
              </div>
              <div className="stat-content">
                <span className="stat-number">6+</span>
                <span className="stat-label">Major Achievements</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaMedal />
              </div>
              <div className="stat-content">
                <span className="stat-number">₹50K</span>
                <span className="stat-label">Total Awards</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaStar />
              </div>
              <div className="stat-content">
                <span className="stat-number">9.22</span>
                <span className="stat-label">CGPA Maintained</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaCode />
              </div>
              <div className="stat-content">
                <span className="stat-number">500+</span>
                <span className="stat-label">DSA Problems</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements