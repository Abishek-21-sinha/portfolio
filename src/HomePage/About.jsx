import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

export function About() {

  // Animation variants
  const sectionVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1 }
    }
  };

  const headingVariant = {
    hidden: { opacity: 0, y: -60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const imageVariant = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1 }
    }
  };

  const textVariant = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1 }
    }
  };

  return (
    <motion.div
      id="aboutme"
      className="about-section"

      variants={sectionVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >

      <Container>

        {/* Heading */}
        <motion.h2
          className="text-white text-center mb-4"
          variants={headingVariant}
        >
          About Me
        </motion.h2>

        {/* Image */}
        <Row className="justify-content-center">

          <Col md={12} className="text-center">

            <motion.img
              src="/image/Template_image/cartoon-629.gif"
              alt="Abhishek Kumar"
              className="about-img img-fluid"

              variants={imageVariant}

              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            />

          </Col>

        </Row>

        {/* Text */}
        <Row className="justify-content-center mt-4">

          <Col md={8} className="text-center">

            <motion.p
              className="about-text text-white"
              variants={textVariant}
            >
              Welcome to my portfolio! I'm Abhishek Kumar, a passionate Android App Developer currently pursuing MCA from MMDU Mullana Haryana. I have strong Android development skills and enjoy building scalable and real-time applications. Skilled in Java, MySQL, API development, React JS, and Firebase. I am a motivated fresher eager to apply my development skills in a professional environment.
            </motion.p>

          </Col>

        </Row>

      </Container>

    </motion.div>
  );
}
