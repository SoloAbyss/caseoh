import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion"; // Import motion
import DesktopNavbar from "./components/DesktopNavbar";
import MobileNav from "./components/MobileNav";
import Cart from "./components/Cart";
import "./styles.css";
import "./cart.css";

function App() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1050) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleCart = () => {
    setCartOpen(prev => !prev);
  };

  return (
    <div>
      <DesktopNavbar
        isMobileMenuOpen={isMobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        toggleCart={toggleCart}
      />
      <AnimatePresence>
        {isMobileMenuOpen && <MobileNav />}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          // Use a React Fragment (<>) to render both components conditionally
          <>
            {/* The new backdrop element */}
            <motion.div
              className="cart-backdrop"
              onClick={() => setCartOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            
            {/* Your existing Cart component */}
            <Cart setCartOpen={setCartOpen} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;