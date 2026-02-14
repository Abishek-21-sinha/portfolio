// src/pages/Project.jsx
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./Project.css";

export function Project() {

  // animation variants
  const containerVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariant = {
    hidden: {
      opacity: 0,
      y: 80
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (

    <div id="project" className="mt-3 mt-md-0">

      <Container className="animation my-5 mt-8">

        {/* Heading */}
        <motion.h2
          className="text-center mb-4 text-light"

          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>


        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          <Row className="g-4">

            {/* Project 1 */}
            <Col md={6}>

              <motion.div
                className="project-card"
                variants={cardVariant}

                whileHover={{
                  scale: 1.05
                }}
              >

                <img
                  src="/image/Project_img/track.webp"
                  alt="BusTracking App"
                  className="project-media"
                  style={{ height: "200px" }}
                />

                <h3>BusTracking App (Android)</h3>

                <p>
                  Real-time public bus tracking app with Firebase and Google Maps API.
                  Shows live bus location, ETA, and stop information with role-based access.
                </p>

                <div className="project-links">

                  <Button
                    variant="primary"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/BustrackApp/releases/download/v1.0.5/app-release.apk"
                    target="_blank"
                  >
                    View Project
                  </Button>

                  <Button
                    variant="dark"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/BustrackApp"
                    target="_blank"
                  >
                    View Code
                  </Button>

                </div>

              </motion.div>

            </Col>


            {/* Project 2 */}
            <Col md={6}>

              <motion.div
                className="project-card"
                variants={cardVariant}

                whileHover={{
                  scale: 1.05
                }}
              >

                <img
                  src="/image/Project_img/img_college.png"
                  alt="College Management"
                  className="project-media"
                  style={{ height: "200px" }}
                />

                <h3>College Management System</h3>

                <p>
                  Full-stack system with authentication, student management,
                  attendance tracking, and admin dashboard using React and Node.js.
                </p>

                <div className="project-links">

                  <Button
                    variant="primary"
                    size="sm"
                    href="https://collegemanagementreact.netlify.app/"
                    target="_blank"
                  >
                    View Project
                  </Button>

                  <Button
                    variant="dark"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/collegemangement_backend_node"
                    target="_blank"
                  >
                    View Code
                  </Button>

                </div>

              </motion.div>

            </Col>


            {/* Project 3 NEW */}
            <Col md={6}>

              <motion.div
                className="project-card"
                variants={cardVariant}
                whileHover={{ scale: 1.05 }}
              >

                <img
                  src="/image/Project_img/portfolio.png"
                  alt="Portfolio"
                  className="project-media"
                 style={{
                    height: "200px",
                    width: "100%",
                    objectFit: "contain",
                    backgroundColor: "#fff",
                    padding: "10px",
                    borderRadius: "10px"
                  }}
                />

                <h3>Personal Portfolio Website</h3>

                <p>
                  Developed responsive portfolio using React, Bootstrap,
                  and Framer Motion with modern animations and dynamic UI.
                </p>

                <div className="project-links">

                  <Button
                    variant="primary"
                    size="sm"
                    href="#"
                  >
                    View Project
                  </Button>

                  <Button
                    variant="dark"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/portfolio"
                  >
                    View Code
                  </Button>

                </div>

              </motion.div>

            </Col>


            {/* Project 4 NEW */}
            <Col md={6}>

              <motion.div
                className="project-card"
                variants={cardVariant}
                whileHover={{ scale: 1.05 }}
              >

                <img
                  src="/image/Project_img/timetable.png"
                  alt="Timetable App"
                  className="project-media"
                  style={{
                    height: "200px",
                    width: "100%",
                    objectFit: "contain",
                    backgroundColor: "#fff",
                    padding: "10px",
                    borderRadius: "10px"
                  }}
                />

                <h3>College Timetable App</h3>

                <p>
                  Developed timetable management system with role-based access
                  for students and admin using Flutter and Firebase.
                </p>

                <div className="project-links">

                  <Button
                    variant="primary"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/Timetable---App/releases/download/v1.0.0/app-arm64-v8a-release.apk"
                    target="_blank"
                  >
                    View Project
                  </Button>

                  <Button
                    variant="dark"
                    size="sm"
                    href="https://github.com/Abishek-21-sinha/Timetable---App"
                    target="_blank"
                  >
                    View Code
                  </Button>

                </div>

              </motion.div>

            </Col>

          </Row>

        </motion.div>

      </Container>

    </div>
  );
}
