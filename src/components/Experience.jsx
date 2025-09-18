import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaUserTie, FaUsers, FaCalendarAlt, FaMapMarkerAlt, 
  FaTasks, FaTrophy, FaHandshake, FaStar, FaChartLine 
} from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const experiences = [
    {
      id: 1,
      title: "Joint Secretary, Sports Club, AIT",
      organization: "Army Institute of Technology",
      duration: "July 2024 - 2025",
      type: "Leadership Position",
      responsibilities: [
        "Co-led planning & execution of Aakriti, the annual sports fest, managing 200+ participants and event logistics",
        "Coordinated inter-college sports competitions and tournaments",
        "Managed sports equipment and facility allocations",
        "Led a team of sports coordinators and volunteers"
      ],
      achievements: [
        "Successfully organized annual sports festival with 200+ participants",
        "Improved sports participation by 40% compared to previous year",
        "Established partnerships with local sports clubs"
      ],
      skills: ["Event Management", "Team Leadership", "Logistics Coordination", "Budget Management"]
    },
    {
      id: 2,
      title: "Leader, Smart India Hackathon",
      organization: "Government of India Initiative",
      duration: "August 2024",
      type: "Technical Leadership",
      responsibilities: [
        "Led a 5-member team, developing a power demand visualization system",
        "Represented college at institutional round of Smart India Hackathon",
        "Coordinated technical implementation and project presentation",
        "Managed timeline and deliverables for hackathon submission"
      ],
      achievements: [
        "Successfully qualified for institutional round",
        "Developed innovative power demand visualization solution",
        "Enhanced team collaboration and technical skills"
      ],
      skills: ["Team Leadership", "Project Management", "Data Visualization", "System Design"]
    },
    {
      id: 3,
      title: "SE Member, PR Cell, AIT",
      organization: "Army Institute of Technology",
      duration: "July 2024-2025",
      type: "Communication & Outreach",
      responsibilities: [
        "Coordinated alumni meet as Team Lead, managing end-to-end interactions with 100+ alumni",
        "Developed communication strategies for college events and initiatives",
        "Created promotional content for social media and college website",
        "Managed relationships with external stakeholders and media"
      ],
      achievements: [
        "Successfully organized alumni meet with 100+ attendees",
        "Increased social media engagement by 60%",
        "Established stronger connections with alumni network"
      ],
      skills: ["Public Relations", "Event Coordination", "Content Creation", "Stakeholder Management"]
    }
  ]

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Positions of Responsibility
        </motion.h2>

        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Leadership roles and organizational contributions during my academic journey
        </motion.p>

        <div className="experience-timeline">
        <motion.div
          className="timeline-line-main"
          initial={{ scaleY: 0, originY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: -15 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="experience-card"
                whileHover={{ 
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                  y: -5
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="experience-header">
                  <motion.div 
                    className="experience-icon"
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.2,
                      color: "#3b82f6"
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <FaUsers />
                  </motion.div>
                  <div className="experience-meta">
                    <h3 className="experience-title">{exp.title}</h3>
                    <h4 className="experience-organization">{exp.organization}</h4>
                    <div className="experience-details">
                      <div className="detail">
                        <FaCalendarAlt />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="experience-type">{exp.type}</div>
                    </div>
                  </div>
                </div>

                <div className="experience-content">
                  <div className="responsibilities">
                    <h5><FaTasks /> Key Responsibilities</h5>
                    <ul>
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="achievements">
                    <h5><FaChartLine /> Achievements</h5>
                    <ul>
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="skills-gained">
                    <h5>Skills Developed</h5>
                    <div className="skills-tags">
                      {exp.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                className="timeline-line"
                initial={{ height: 0 }}
                animate={inView ? { height: "100%" } : {}}
                transition={{ duration: 0.8, delay: index * 0.3 + 0.5 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="experience-summary"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="summary-content">
            <h4>Leadership Impact</h4>
            <p>
              Through various leadership positions, I have developed strong organizational, 
              communication, and team management skills while making a positive impact on 
              college community and student life.
            </p>
            <div className="impact-stats">
              <motion.div 
                className="impact-item"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span 
                  className="impact-number"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  300+
                </motion.span>
                <span className="impact-label">People Managed</span>
              </motion.div>
              <motion.div 
                className="impact-item"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span 
                  className="impact-number"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.4 }}
                >
                  3
                </motion.span>
                <span className="impact-label">Leadership Roles</span>
              </motion.div>
              <motion.div 
                className="impact-item"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span 
                  className="impact-number"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.6 }}
                >
                  2+
                </motion.span>
                <span className="impact-label">Years Experience</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience