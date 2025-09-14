import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles.css";

// Animation variants for the dropdown
const navbarDropdownVariants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
      staggerChildren: 0.08,
    },
  },
};

const navbarDropdownSectionVariants = {
  hidden: { opacity: 0, y: -15, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
};

// Desktop Navbar component
const DesktopNavbar = ({ isMobileMenuOpen, setMobileMenuOpen, toggleCart }) => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const closeDropdownTimeout = useRef(null);

  // Show dropdown on mouse enter
  const handleMouseEnter = () => {
    clearTimeout(closeDropdownTimeout.current);
    setDropdownVisible(true);
  };

  // Hide dropdown on mouse leave
  const handleMouseLeave = () => {
    closeDropdownTimeout.current = setTimeout(() => {
      setDropdownVisible(false);
    }, 200);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div
      className={`navbar-desktop${
        isDropdownVisible || isMobileMenuOpen ? " navbar-dropdown-open" : ""
      }`}
    >
      <div className="navbar-logo">
        <img
          src="assets/CaseOH! logo - wide.png"
          alt="logo"
          draggable="false"
        />
      </div>

      <div id="navbar-hide" className="navbar-items">
        <div className="navbar-item">
          <a href="#">
            <img className="navbar-icon" src="assets/House Icon.png" alt="House icon" />
            Home
          </a>
        </div>

        <div
          className="navbar-item"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <a href="#">
            <img className="navbar-icon" src="assets/Shop Icon.png" alt="Shop icon" />
            Shop
            <img
              className="navbar-icon-small"
              src="assets/Chevron.png"
              alt="Dropdown icon"
            />
          </a>
        </div>

        <div className="navbar-item">
          <a href="#">
            <img
              className="navbar-icon"
              src="assets/Sparkle Icon.png"
              alt="New Arrivals icon"
            />
            New Arrivals
          </a>
        </div>

        <div className="navbar-item">
          <a href="#">
            <img className="navbar-icon" src="assets/Fire Icon.png" alt="Best Sellers icon" />
            Best Sellers
          </a>
        </div>
      </div>

      <div className="navbar-quick-actions">
        <a id="navbar-hide" href="#">
          <img className="navbar-icon" src="assets/Account.png" alt="Account" />
        </a>
        <a id="navbar-hide" href="#">
          <img className="navbar-icon" src="assets/Favourites.png" alt="Favourites" />
        </a>
        <a onClick={toggleCart} style={{cursor: 'pointer'}}>
          <img className="navbar-cart-icon" src="assets/Cart.png" alt="Cart" />
        </a>
        <div
          className={`navbar-hamburger-menu${
            isMobileMenuOpen ? " navbar-hamburger-active" : ""
          }`}
          id="navbar-hamburger-menu"
          onClick={toggleMobileMenu}
        >
          <div className="navbar-hamburger-line navbar-hamburger-top"></div>
          <div className="navbar-hamburger-line navbar-hamburger-middle"></div>
          <div className="navbar-hamburger-line navbar-hamburger-bottom"></div>
        </div>
      </div>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isDropdownVisible && (
          <motion.div
            className="navbar-shop-dropdown"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={navbarDropdownVariants}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="navbar-dropdown-items">
              <motion.div
                variants={navbarDropdownSectionVariants}
                className="navbar-popular-links"
              >
                <div className="navbar-popular-link">
                  <img src="assets/Apple icon.svg" alt="Apple Cases" />
                  <a>Apple Cases</a>
                </div>
                <div className="navbar-popular-link">
                  <img src="assets/Samsung Icon.svg" alt="Samsung Cases" />
                  <a>Samsung Cases</a>
                </div>
                <div className="navbar-popular-link">
                  <img src="assets/Shop All Icon.svg" alt="Shop All" />
                  <a>Shop All</a>
                </div>
              </motion.div>

              <motion.div variants={navbarDropdownSectionVariants} className="navbar-divider" />

              <motion.div
                className="navbar-dropdown-links"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                }}
              >
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Style</h1>
                  <a href="#">Sanrio</a>
                  <a href="#">Kawaii</a>
                  <a href="#">Food</a>
                  <a href="#">Beach</a>
                  <a href="#">Y2k</a>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Type</h1>
                  <a href="#">Clear</a>
                  <a href="#">Partially Clear</a>
                  <a href="#">Full Charm</a>
                  <a href="#">Flat Resin</a>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Holidays</h1>
                  <a href="#">Halloween</a>
                  <a href="#">Christmas</a>
                  <a href="#">Valenties</a>
                  <a href="#">Easter</a>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Other</h1>
                  <a href="#">Build Your Own Case</a>
                  <a href="#">FAQ</a>
                  <a href="#">Repairs</a>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DesktopNavbar;