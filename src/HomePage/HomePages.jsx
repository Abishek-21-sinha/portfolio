import { Container, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function HomePages() {
  // Typewriter Text Logic
  const [typedText, setTypedText] = useState("");
  const fullText = "Hi, I’m Abhishek Kumar";
  const typingSpeed = 100;

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(prevText => prevText + fullText.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, typingSpeed);

    return () => clearInterval(typingInterval);
  }, [fullText, typingSpeed]);

  // Combined CSS Styles (Animations and Hover Effects)
  const animationStyle = `
    /* Left-to-Right Moving Text Animation */
    .moving-text {
        display: inline-block; 
        animation: moveLtoR 3s ease-in-out infinite alternate;
    }

    @keyframes moveLtoR {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(50px); 
        }
    }

    /* Button Hover: 3D Press Down Effect */
    .btn-warning {
        transition: all 0.2s ease-in-out; 
    }
    .btn-warning:hover {
        background-color: #e0a800 !important; 
        transform: translateY(2px) translateX(2px);
        box-shadow: 0 0 5px rgba(0, 0, 0, 0.5) !important;
    }

    /* --- HERO IMAGE ANIMATION --- */

    /* 1. Keyframes for Pulsing Border Glow */
    @keyframes border-glow-anim {
        0% {
            border-color: #ff00ff; /* Pink */
            box-shadow: 0 0 15px rgba(255, 0, 255, 0.7);
        }
        50% {
            border-color: #00ffff; /* Cyan */
            box-shadow: 0 0 25px rgba(0, 255, 255, 0.9);
        }
        100% {
            border-color: #ff00ff; /* Pink */
            box-shadow: 0 0 15px rgba(255, 0, 255, 0.7);
        }
    }
    .no-bottom-margin {
    margin-bottom: 0 !important;
    padding-bottom: 0 !important;
}
    /* 2. Base styles for the image (ALWAYS ACTIVE) */
    .hero-profile-img {
        max-width: 350px;
        border-radius: 50%;
        
        /* Initial subtle glow and border */
        border: 5px solid rgba(255, 255, 255, 0.2); 
        box-shadow: 0 0 15px rgba(0, 255, 255, 0.3);
        
        /* Smooth transitions for Hover */
        transition: transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), 
                    box-shadow 0.5s ease-in-out,
                    border-color 0.5s ease-in-out;
        
        /* Enable 3D transformations */
        transform-style: preserve-3d;
        perspective: 1000px;

        /*  ALWAYS ACTIVE: Lift up, slightly scale, and apply a subtle 3D rotation */
        transform: translateY(-15px) scale(1.03) rotateX(3deg) rotateY(-3deg);
        
        /*  ALWAYS ACTIVE: Pulsing border glow animation */
        animation: border-glow-anim 2s infinite alternate ease-in-out;
        
        /*  ALWAYS ACTIVE: Main box shadow for the lift effect */
        box-shadow: 0 20px 50px rgba(0, 255, 255, 0.7), 0 0 30px rgba(255, 0, 255, 0.6);
    }


    .hero-profile-img:hover {
        transform: translateY(-17px) scale(1.04) rotateX(3deg) rotateY(-3deg) !important;
        box-shadow: 0 25px 60px rgba(0, 255, 255, 0.8), 0 0 40px rgba(255, 0, 255, 0.7) !important;
    }
  `;

  return (
    <div id="home">
      {/* Inject the CSS animation styles */}
      <style>{animationStyle}</style>

      {/* Hero Section */}
      < div className="animation mt-4 mb-4" >
        <Container>
          <Row className="align-items-center text-white" style={{ minHeight: "80vh", }}>
            <Col md={6} className="text-center" style={{ marginLeft: "-40px" }}>
              <img
                src="/image/SubTemplate_image/Image-removebg-preview.png" // Placeholder image source
                alt="Abhishek Kumar"
                // ✅ Hero Image Class Added Here
                className="img-fluid rounded-circle shadow-lg hero-profile-img"
                style={{ maxWidth: "350px" }}
              />
            </Col>
            <Col md={6} className="mt-3 mt-md-0">
              {/* Typewriter Text */}
              <h1 className="fw-bold display-4">{typedText}</h1>

              {/* Left-to-Right Moving Text */}
              <p className="lead fs-2 fw-semibold text-warning moving-text">
                A Passionate Android Developer
              </p>

              <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
                Currently, I am pursuing MCA with computer science,
                A curious brain who love to explore new technology.
              </p>
              <motion.a
                href="/docs/AbhishekNewResume1.pdf"
                download
                className="download-btn"

                initial={{
                  opacity: 0,
                  y: 60,
                  scale: 0.7
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}

                transition={{
                  duration: 0.8,
                  delay: 1,
                  type: "spring",
                  stiffness: 120
                }}

                whileHover={{
                  scale: 1.2,
                  y: -5,
                  boxShadow:
                    "0 0 25px #ffcc00, 0 0 50px #ff8800, 0 0 70px rgba(255,136,0,0.7)",
                }}

                whileTap={{
                  scale: 0.85
                }}
              >
                ⬇ Download CV
              </motion.a>
            </Col>
          </Row>
        </Container>
      </div >

    </div>
  );
}