import { Navbar, Nav, Container } from 'react-bootstrap';
import './appnav.css';
import { Link } from "react-scroll";
import { useState } from "react";
import { motion } from "framer-motion";

export function AppNavbar() {

  const [expanded, setExpanded] = useState(false);

  // Navbar animation
  const navVariant = {
    hidden: {
      y: -80,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Logo animation
  const logoVariant = {
    hidden: {
      opacity: 0,
      x: -50
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.3,
        duration: 0.6
      }
    }
  };

  // Nav items stagger animation
  const navContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const navItem = {
    hidden: {
      opacity: 0,
      y: -20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (

    <motion.div
      variants={navVariant}
      initial="hidden"
      animate="visible"
    >

      <Navbar
        bg="light"
        expand="lg"
        expanded={expanded}
        className="cust_tum shadow-sm fixed-top"
      >

        <Container>

          {/* Logo */}
          <motion.div variants={logoVariant}>

            <Navbar.Brand
              as={Link}
              to="home"
              smooth={true}
              duration={500}
              offset={-70}
              className="fw-bold fs-4 text-dark"
              style={{ cursor: "pointer" }}
            >
              Abhishek Kumar
            </Navbar.Brand>

          </motion.div>


          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            onClick={() => setExpanded(expanded ? false : "expanded")}
          />


          <Navbar.Collapse id="basic-navbar-nav">

            <motion.div
              variants={navContainer}
              initial="hidden"
              animate="visible"
              className="ms-auto"
            >

              <Nav className="gap-3">

                {[
                  { name: "About me", to: "aboutme" },
                  { name: "Skills", to: "skills" },
                  { name: "Education", to: "education" },
                  { name: "Project", to: "project" },
                  { name: "Contact me", to: "contactme" }
                ].map((item, index) => (

                  <motion.div
                    key={index}
                    variants={navItem}
                    whileHover={{
                      scale: 1.1,
                      color: "#0d6efd"
                    }}
                  >

                    <Nav.Link
                      as={Link}
                      to={item.to}
                      smooth={true}
                      duration={500}
                      offset={-70}
                      className="custom-nav-link"
                      onClick={() => setExpanded(false)}
                    >
                      {item.name}
                    </Nav.Link>

                  </motion.div>

                ))}

              </Nav>

            </motion.div>

          </Navbar.Collapse>

        </Container>

      </Navbar>

    </motion.div>
  );
}
