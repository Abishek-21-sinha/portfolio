import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./Contact.css";

export const Contact = () => {

  // animation variants
  const sectionVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1 }
    }
  };

  const headingVariant = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const cardVariant = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  const fieldVariant = {
    hidden: {
      opacity: 0,
      x: -50
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const buttonVariant = {
    hidden: {
      opacity: 0,
      scale: 0
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (

    <motion.div
      id="contactme"
      className="mt-3 mt-md-0"

      variants={sectionVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >

      <section id="contact" className="animation py-5">

        <Container>

          <Row className="justify-content-center">

            <Col md={8}>

              {/* Heading */}
              <motion.h2
                className="text-center mb-4 text-light"
                variants={headingVariant}
              >
                Contact Me
              </motion.h2>


              {/* Card */}
              <motion.div
                className="contact-card p-4"
                variants={cardVariant}
              >

                <Form>

                  {/* Name */}
                  <motion.div variants={fieldVariant}>
                    <Form.Group className="mb-3 text-start">
                      <Form.Label className="text-light">Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                      />
                    </Form.Group>
                  </motion.div>


                  {/* Email */}
                  <motion.div variants={fieldVariant}>
                    <Form.Group className="mb-3 text-start">
                      <Form.Label className="text-light">Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                      />
                    </Form.Group>
                  </motion.div>


                  {/* Message */}
                  <motion.div variants={fieldVariant}>
                    <Form.Group className="mb-3 text-start">
                      <Form.Label className="text-light">Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Write your message..."
                      />
                    </Form.Group>
                  </motion.div>


                  {/* Button */}
                  <motion.div
                    className="text-center"
                    variants={buttonVariant}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="outline-light"
                        type="submit"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </motion.div>

                </Form>

              </motion.div>

            </Col>

          </Row>

        </Container>

      </section>

    </motion.div>
  );
};
