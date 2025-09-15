import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "../styles.css";

const navbarDropdownVariants = {
  hidden: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.08 } },
};

const navbarDropdownSectionVariants = {
  hidden: { opacity: 0, y: -15, transition: { duration: 0.35 } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const DesktopNavbar = ({ isMobileMenuOpen, setMobileMenuOpen, toggleCart }) => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const closeDropdownTimeout = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(closeDropdownTimeout.current);
    setDropdownVisible(true);
  };

  const handleMouseLeave = () => {
    closeDropdownTimeout.current = setTimeout(() => {
      setDropdownVisible(false);
    }, 200);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className={`navbar-desktop${isDropdownVisible || isMobileMenuOpen ? " navbar-dropdown-open" : ""}`}>
      <div className="navbar-logo">
        <Link to="/">
          <img src="assets/CaseOH! logo - wide.png" alt="logo" draggable="false" />
        </Link>
      </div>

      <div id="navbar-hide" className="navbar-items">
        <div className="navbar-item">
          <Link to="#"> {/* placeholder */}
            <img className="navbar-icon" src="assets/House Icon.png" alt="House icon" />
            Home
          </Link>
        </div>

        <div className="navbar-item" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <Link to="#"> {/* placeholder for dropdown main link */}
            <img className="navbar-icon" src="assets/Shop Icon.png" alt="Shop icon" />
            Shop
            <img className="navbar-icon-small" src="assets/Chevron.png" alt="Dropdown icon" />
          </Link>
        </div>

        <div className="navbar-item">
          <Link to="#"> {/* placeholder */}
            <img className="navbar-icon" src="assets/Sparkle Icon.png" alt="New Arrivals icon" />
            New Arrivals
          </Link>
        </div>

        <div className="navbar-item">
          <Link to="#"> {/* placeholder */}
            <img className="navbar-icon" src="assets/Fire Icon.png" alt="Best Sellers icon" />
            Best Sellers
          </Link>
        </div>
      </div>

      <div className="navbar-quick-actions">
        <Link id="navbar-hide" to="#"><img className="navbar-icon" src="assets/Account.png" alt="Account" /></Link>
        <Link id="navbar-hide" to="#"><img className="navbar-icon" src="assets/Favourites.png" alt="Favourites" /></Link>
        <a onClick={toggleCart} style={{ cursor: "pointer" }}>
          <img className="navbar-cart-icon" src="assets/Cart.png" alt="Cart" />
        </a>
        <div
          className={`navbar-hamburger-menu${isMobileMenuOpen ? " navbar-hamburger-active" : ""}`}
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
              <motion.div variants={navbarDropdownSectionVariants} className="navbar-popular-links">
                <div className="navbar-popular-link">
                  <img src="assets/Apple icon.svg" alt="Apple Cases" />
                  <Link to="#">Apple Cases</Link>
                </div>
                <div className="navbar-popular-link">
                  <img src="assets/Samsung Icon.svg" alt="Samsung Cases" />
                  <Link to="#">Samsung Cases</Link>
                </div>
                <div className="navbar-popular-link">
                  <img src="assets/Shop All Icon.svg" alt="Shop All" />
                  <Link to="/shop">Shop All</Link> {/* only real route */}
                </div>
              </motion.div>

              <motion.div variants={navbarDropdownSectionVariants} className="navbar-divider" />

              <motion.div className="navbar-dropdown-links">
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Style</h1>
                  <Link to="#">Sanrio</Link>
                  <Link to="#">Kawaii</Link>
                  <Link to="#">Food</Link>
                  <Link to="#">Beach</Link>
                  <Link to="#">Y2k</Link>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Type</h1>
                  <Link to="#">Clear</Link>
                  <Link to="#">Partially Clear</Link>
                  <Link to="#">Full Charm</Link>
                  <Link to="#">Flat Resin</Link>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Holidays</h1>
                  <Link to="#">Halloween</Link>
                  <Link to="#">Christmas</Link>
                  <Link to="#">Valentines</Link>
                  <Link to="#">Easter</Link>
                </motion.div>
                <motion.div variants={navbarDropdownSectionVariants} className="navbar-links">
                  <h1 className="navbar-link-header">Other</h1>
                  <Link to="#">Build Your Own Case</Link>
                  <Link to="#">FAQ</Link>
                  <Link to="#">Repairs</Link>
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
