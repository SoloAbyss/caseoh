import React from "react";
import { motion } from "framer-motion";
import "../styles.css";

// Animation variants for the mobile navigation panel
const mobileNavVariants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// Mobile navigation component
const MobileNav = () => {
  // Calculate top position based on navbar height
  const navbarHeight = document.querySelector('.navbar-desktop')?.offsetHeight || 81;

  return (
    <motion.div
      className="mobile-nav"
      variants={mobileNavVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      style={{
        top: `${navbarHeight}px`,
        height: `calc(100vh - ${navbarHeight}px)`,
        display: 'flex'
      }}
    >
      <div className="mobile-nav-main-links">
        <a href="#"><img className="mobile-nav-icon" src="assets/House Icon.png" alt="" />Home</a>
        <a href="#"><img className="mobile-nav-icon" src="assets/Shop Icon.png" alt="" />Shop<img className="mobile-nav-icon-small" src="assets/Chevron.png" alt=""/></a>
        <a href="#"><img className="mobile-nav-icon" src="assets/Sparkle Icon.png" alt="" />New Arrivals</a>
        <a href="#"><img className="mobile-nav-icon" src="assets/Fire Icon.png" alt="" />Best Sellers</a>
      </div>
      <div className="mobile-nav-footer-links">
        <a href="#"><img className="mobile-nav-icon" src="assets/Account.png" alt="" />Account</a>
        <a href="#"><img className="mobile-nav-icon" src="assets/Favourites.png" alt=""/>Favourites</a>
      </div>
    </motion.div>
  );
};

export default MobileNav;