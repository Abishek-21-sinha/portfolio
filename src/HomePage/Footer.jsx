import React from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Footer.css";

export default function Footer() {

  // Footer animation
  const footerVariant = {
    hidden: {
      opacity: 0,
      y: 80
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        staggerChildren: 0.2
      }
    }
  };

  // Icon animation
  const iconVariant = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  // floating animation
  const floating = {
    y: [0, -8, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const socials = [

    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/abhishek_sinha.21"
    },

    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/abhishek-kumar-375421288/"
    },

    {
      icon: <FaGithub />,
      link: "https://github.com/Abhishek-21-sinha"
    },

    {
      icon: <FaFacebook />,
      link: "https://facebook.com"
    },

    {
      icon: <FaWhatsapp />,
      link: "https://wa.me/9113194818?text=Hello%20Abhishek,%20I%20saw%20your%20portfolio"
    }

  ];


  return (

    <motion.footer
      className="footer-card text-white py-4 mt-5"

      variants={footerVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >

      <div className="container text-center">

        {/* Heading */}
        <motion.h5
          className="mb-3"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Connect with me
        </motion.h5>


        {/* Icons */}
        <motion.div
          className="d-flex justify-content-center gap-4"
          variants={footerVariant}
        >

          {socials.map((item, index) => (

            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white fs-4"

              variants={iconVariant}

              animate={floating}

              whileHover={{
                scale: 1.4,
                color: "#00ffff",
                textShadow: "0 0 15px #00ffff"
              }}

              whileTap={{
                scale: 0.9
              }}
            >
              {item.icon}
            </motion.a>

          ))}

        </motion.div>


        {/* Email */}
        <motion.p
          className="mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >

          Email:{" "}

          <a
            href="mailto:abhisheksinhabgs471@gmail.com"
            className="email-link"
          >
            abhisheksinhabgs471@gmail.com
          </a>

        </motion.p>



        {/* Copyright */}
        <motion.p
          className="mt-3 mb-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          © 2025 Abhishek Kumar | All Rights Reserved
        </motion.p>

      </div>

    </motion.footer>
  );
}
