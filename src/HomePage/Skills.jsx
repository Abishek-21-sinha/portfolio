// src/pages/Skills.jsx
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import "./Skills.css";

export function Skills() {

  // floating animation function (random feel)
  const floatingAnimation = {
    animate: {
      y: [0, -20, 0, -15, 0],
      x: [0, 10, -10, 5, 0],
      rotate: [0, 3, -3, 2, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="mt-5 mb-5 text-white mt-3 mt-md-0" id="skills">

      <Container>

        {/* Heading */}
        <div className="text-center mb-4">

          <motion.h2
            className="fw-bold mb-3"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Skills
          </motion.h2>

          <motion.p
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              textAlign: "justify",
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            My primary area of expertise is Android Development, leveraging Java and C++ to build robust mobile applications. I also possess proficiency in building small and medium web applications using React and JavaScript, with a keen eye for coding interactive layouts.

            For a deeper look, please visit my Github and Projects section.
          </motion.p>

        </div>


        {/* Row 1 */}
        <Row className="justify-content-center text-center mb-4">

          {[
            "/image/Skills/Android-removebg-preview.png",
            "/image/Skills/java_icon.png",
            "/image/Skills/sql_icon.png",
            "/image/Skills/react_icon.png"
          ].map((src, index) => (

            <Col md={3} sm={6} xs={12} className="mb-3" key={index}>

              <motion.div
                className="skill-icon"

                variants={floatingAnimation}
                animate="animate"

                whileHover={{
                  scale: 1.2,
                  rotate: 5
                }}

                transition={{
                  delay: index * 0.2
                }}
              >
                <img src={src} alt="skill" />
              </motion.div>

            </Col>

          ))}

        </Row>


        {/* Row 2 */}
        <Row className="justify-content-center text-center">

          {[
            "/image/Skills/c++_icon.png",
            "/image/Skills/firebase-removebg-preview.png",
            "/image/Skills/js_icon.png",
            "/image/Skills/github_icon.png"
          ].map((src, index) => (

            <Col md={3} sm={6} xs={12} className="mb-3" key={index}>

              <motion.div
                className="skill-icon"

                variants={floatingAnimation}
                animate="animate"

                whileHover={{
                  scale: 1.2,
                  rotate: -5
                }}

                transition={{
                  delay: index * 0.3
                }}
              >
                <img src={src} alt="skill" />
              </motion.div>

            </Col>

          ))}

        </Row>

      </Container>

    </div>
  );
}
