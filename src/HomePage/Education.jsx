import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import "./Education.css";

export function Education() {

    // animation variants
    const leftVariant = {
        hidden: { opacity: 0, x: -100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8 }
        }
    };

    const rightVariant = {
        hidden: { opacity: 0, x: 100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8 }
        }
    };

    const dotVariant = {
        hidden: { scale: 0 },
        visible: {
            scale: 1,
            transition: {
                duration: 0.5,
                type: "spring",
                stiffness: 200
            }
        }
    };

    const sectionVariant = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { duration: 1 }
        }
    };

    return (

        <motion.div
            className="education-section mt-5 mb-5 text-white mt-3 mt-md-0"
            id="education"

            variants={sectionVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >

            <Container>

                {/* Heading */}
                <motion.h2
                    className="text-center fw-bold mb-5"
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    Education
                </motion.h2>


                {/* Row 1 */}
                <Row className="align-items-center mb-5">

                    <Col xs={6} md={6} className="text-start p-0 m-0">

                        <motion.div
                            className="edu-card"
                            variants={leftVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <h4>MCA</h4>
                            <p className="mb-1">(Masters of Computer Application)</p>
                            <p className="mb-1">
                                Maharishi Markandeshwar University, Mullana, Ambala, Haryana
                            </p>
                            <p>Aug 2024 - 2026 - Present</p>
                        </motion.div>

                    </Col>

                    <Col xs={6} md={6} className="d-flex align-items-center justify-content-center">

                        <motion.div
                            className="timeline-dot"
                            variants={dotVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        />

                        <div className="timeline-line"></div>

                    </Col>

                </Row>


                {/* Row 2 */}
                <Row className="align-items-center mb-5">

                    <Col xs={6} md={6} className="d-flex align-items-center justify-content-center">

                        <div className="timeline-line"></div>

                        <motion.div
                            className="timeline-dot"
                            variants={dotVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        />

                    </Col>

                    <Col xs={6} md={6} className="text-start p-0">

                        <motion.div
                            className="edu-card2"
                            variants={rightVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <h4>B.SC</h4>
                            <p className="mb-1">(Bachelors of Science)</p>
                            <p className="mb-1">
                                Lalit Narayan Mithila University, Darbhanga, Bihar
                            </p>
                            <p>2020 - 2023</p>
                        </motion.div>

                    </Col>

                </Row>


                {/* Row 3 */}
                <Row className="align-items-center mb-5">

                    <Col xs={6} md={6} className="text-start p-0 m-0">

                        <motion.div
                            className="edu-card"
                            variants={leftVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <h4>12th</h4>
                            <p className="mb-1">(Mathematics)</p>
                            <p className="mb-1">
                                BSEB Patna (B.S.S Collegiate +2 High School, Begusarai)
                            </p>
                            <p>2017 - 2019</p>
                        </motion.div>

                    </Col>

                    <Col xs={6} md={6} className="d-flex align-items-center justify-content-center">

                        <motion.div
                            className="timeline-dot"
                            variants={dotVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        />

                        <div className="timeline-line"></div>

                    </Col>

                </Row>


                {/* Row 4 */}
                <Row className="align-items-center mb-5">

                    <Col xs={6} md={6} className="d-flex align-items-center justify-content-center">

                        <div className="timeline-line"></div>

                        <motion.div
                            className="timeline-dot"
                            variants={dotVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        />

                    </Col>

                    <Col xs={6} md={6} className="text-start p-0">

                        <motion.div
                            className="edu-card2"
                            variants={rightVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <h4>10th</h4>
                            <p className="mb-1">BSEB Patna</p>
                            <p className="mb-1">
                                J.K Inter High School, Begusarai
                            </p>
                            <p>2017</p>
                        </motion.div>

                    </Col>

                </Row>

            </Container>

        </motion.div>
    );
}
