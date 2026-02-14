import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollToTopButton() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);


  return (

    <AnimatePresence>

      {show && (

        <Link to="home" smooth={true} duration={500}>

          <motion.button

            initial={{ opacity: 0, scale: 0, y: 50 }}

            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -10, 0]
            }}

            exit={{
              opacity: 0,
              scale: 0,
              y: 50
            }}

            transition={{
              duration: 0.5,
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}

            whileHover={{
              scale: 1.2,
              boxShadow: "0 0 25px #ff00ff"
            }}

            whileTap={{
              scale: 0.9
            }}

            style={{
              position: "fixed",
              bottom: "20px",
              right: "20px",
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              border: "none",
              background: "linear-gradient(45deg, #ff00ff, #00ffff)",
              color: "#fff",
              fontSize: "22px",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(255,0,255,0.7)",
              zIndex: 9999
            }}

          >
            ↑

          </motion.button>

        </Link>

      )}

    </AnimatePresence>

  );
}
